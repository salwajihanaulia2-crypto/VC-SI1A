import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  FileSpreadsheet,
  BookOpenCheck,
  Calculator,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ShieldCheck,
  Check,
  X,
  ClipboardList,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PWAInstallButton } from './PWAInstallButton';

interface JournalEntry {
  id: string;
  date: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
}

interface ReportMetadata {
  entityName: string;
  period: string;
}

interface AccountLine {
  account: string;
  code: string;
  balance: number;
}

type SystemRole = 'staff' | 'auditor' | 'leader';
type VoucherType = 'deposit' | 'fee' | 'lending' | 'expense' | 'payDebt';
type VoucherStatus = 'pending' | 'posted' | 'rejected';

interface InstitutionalVoucher {
  id: string;
  voucherCode: string;
  date: string;
  unit: string;
  type: VoucherType;
  description: string;
  amount: number;
  status: VoucherStatus;
  submittedBy: SystemRole;
  reviewedBy?: SystemRole;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  role: SystemRole;
  action: string;
  reference: string;
  amount?: number;
}

interface BudgetLimits {
  ops: number;
  equip: number;
  lending: number;
}

const LEDGER_STORAGE_KEY = 'salwa_ais_ledger_v1';
const REPORT_META_STORAGE_KEY = 'salwa_ais_report_meta_v1';
const VOUCHER_STORAGE_KEY = 'salwa_ais_vouchers_v1';
const BUDGET_STORAGE_KEY = 'salwa_ais_budgets_v1';
const AUDIT_STORAGE_KEY = 'salwa_ais_audit_v1';

const DEFAULT_REPORT_META: ReportMetadata = {
  entityName: 'KSP & Lembaga Keuangan Mitra',
  period: 'September 2026',
};

const DEFAULT_BUDGETS: BudgetLimits = {
  ops: 1500000,
  equip: 3000000,
  lending: 4000000,
};

const ACCOUNT_OPTIONS = [
  '101 · Kas',
  '102 · Piutang Usaha',
  '103 · Perlengkapan Kantor',
  '104 · Peralatan & Sistem',
  '201 · Utang Usaha',
  '202 · Simpanan & Dana Lembaga',
  '301 · Modal Pemilik',
  '302 · Prive Pemilik',
  '401 · Pendapatan Jasa',
  '501 · Beban Operasional',
  '502 · Beban Gaji & Utilitas',
];

const SAMPLE_ENTRIES: JournalEntry[] = [
  {
    id: 'jr-1',
    date: '2026-09-01',
    description: '[BKM-2026-001] Setoran modal awal & cadangan kas lembaga',
    debitAccount: '101 · Kas',
    creditAccount: '301 · Modal Pemilik',
    amount: 5000000,
  },
  {
    id: 'jr-2',
    date: '2026-09-04',
    description: '[BKK-2026-001] Pengadaan perangkat lunak & perlengkapan arsip',
    debitAccount: '103 · Perlengkapan Kantor',
    creditAccount: '101 · Kas',
    amount: 750000,
  },
  {
    id: 'jr-3',
    date: '2026-09-10',
    description: '[BKM-2026-002] Pendapatan jasa administrasi & rekonsiliasi lembaga',
    debitAccount: '101 · Kas',
    creditAccount: '401 · Pendapatan Jasa',
    amount: 1250000,
  },
  {
    id: 'jr-4',
    date: '2026-09-14',
    description: '[BKK-2026-002] Pembayaran beban listrik, internet & utilitas kantor',
    debitAccount: '502 · Beban Gaji & Utilitas',
    creditAccount: '101 · Kas',
    amount: 350000,
  },
  {
    id: 'jr-5',
    date: '2026-09-18',
    description: '[BKK-2026-003] Pengadaan peralatan sistem komputer (pembelian kredit)',
    debitAccount: '104 · Peralatan & Sistem',
    creditAccount: '201 · Utang Usaha',
    amount: 2000000,
  },
];

const SAMPLE_VOUCHERS: InstitutionalVoucher[] = [
  {
    id: 'vc-1',
    voucherCode: 'BKM-2026-003',
    date: '2026-09-20',
    unit: 'Unit Simpan Pinjam',
    type: 'deposit',
    description: 'Setoran simpanan wajib & sukarela anggota kelompok usaha',
    amount: 1500000,
    status: 'pending',
    submittedBy: 'staff',
  },
  {
    id: 'vc-2',
    voucherCode: 'BKK-2026-004',
    date: '2026-09-21',
    unit: 'Divisi Pembiayaan',
    type: 'lending',
    description: 'Pencairan pembiayaan modal kerja mikro anggota terverifikasi',
    amount: 1200000,
    status: 'pending',
    submittedBy: 'staff',
  },
  {
    id: 'vc-3',
    voucherCode: 'BKM-2026-002',
    date: '2026-09-10',
    unit: 'Sekretariat & Keuangan',
    type: 'fee',
    description: 'Pendapatan jasa administrasi & rekonsiliasi lembaga',
    amount: 1250000,
    status: 'posted',
    submittedBy: 'staff',
    reviewedBy: 'auditor',
  },
];

const SAMPLE_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud-1',
    timestamp: '2026-09-10 09:42',
    role: 'auditor',
    action: 'Otorisasi & Posting Jurnal Otomatis (SAK ETAP)',
    reference: 'BKM-2026-002',
    amount: 1250000,
  },
  {
    id: 'aud-2',
    timestamp: '2026-09-18 14:15',
    role: 'leader',
    action: 'Persetujuan Pengadaan Aset Sistem Komputer',
    reference: 'BKK-2026-003',
    amount: 2000000,
  },
  {
    id: 'aud-3',
    timestamp: '2026-09-20 10:05',
    role: 'staff',
    action: 'Pengajuan Voucher Menunggu Verifikasi',
    reference: 'BKM-2026-003',
    amount: 1500000,
  },
];

function formatIdr(value: number): string {
  const rounded = Math.round(value);
  const absFormatted = Math.abs(rounded).toLocaleString('id-ID');
  return rounded < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

function formatNowTimestamp(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

function getAccountCode(account: string): string {
  const match = account.trim().match(/^(\d{3})/);
  return match ? match[1] : '999';
}

function mapVoucherAccounts(type: VoucherType): {
  debitAccount: string;
  creditAccount: string;
  prefix: 'BKM' | 'BKK';
} {
  switch (type) {
    case 'deposit':
      return {
        debitAccount: '101 · Kas',
        creditAccount: '202 · Simpanan & Dana Lembaga',
        prefix: 'BKM',
      };
    case 'fee':
      return {
        debitAccount: '101 · Kas',
        creditAccount: '401 · Pendapatan Jasa',
        prefix: 'BKM',
      };
    case 'lending':
      return {
        debitAccount: '102 · Piutang Usaha',
        creditAccount: '101 · Kas',
        prefix: 'BKK',
      };
    case 'expense':
      return {
        debitAccount: '501 · Beban Operasional',
        creditAccount: '101 · Kas',
        prefix: 'BKK',
      };
    case 'payDebt':
      return {
        debitAccount: '201 · Utang Usaha',
        creditAccount: '101 · Kas',
        prefix: 'BKK',
      };
  }
}

function computeFinancialStatements(entries: JournalEntry[]) {
  const accountTotals = new Map<string, { debit: number; credit: number }>();

  for (const acc of ACCOUNT_OPTIONS) {
    accountTotals.set(acc, { debit: 0, credit: 0 });
  }

  for (const entry of entries) {
    const debitPrev = accountTotals.get(entry.debitAccount) ?? { debit: 0, credit: 0 };
    accountTotals.set(entry.debitAccount, {
      debit: debitPrev.debit + entry.amount,
      credit: debitPrev.credit,
    });

    const creditPrev = accountTotals.get(entry.creditAccount) ?? { debit: 0, credit: 0 };
    accountTotals.set(entry.creditAccount, {
      debit: creditPrev.debit,
      credit: creditPrev.credit + entry.amount,
    });
  }

  const assets: AccountLine[] = [];
  const liabilities: AccountLine[] = [];
  const revenues: AccountLine[] = [];
  const expenses: AccountLine[] = [];
  let contributedCapital = 0;
  let drawings = 0;

  const sortedAccounts = Array.from(accountTotals.keys()).sort((a, b) =>
    getAccountCode(a).localeCompare(getAccountCode(b))
  );

  for (const account of sortedAccounts) {
    const totals = accountTotals.get(account)!;
    const code = getAccountCode(account);

    if (code.startsWith('1')) {
      const balance = totals.debit - totals.credit;
      if (balance !== 0) assets.push({ account, code, balance });
    } else if (code.startsWith('2')) {
      const balance = totals.credit - totals.debit;
      if (balance !== 0) liabilities.push({ account, code, balance });
    } else if (code === '302') {
      drawings += totals.debit - totals.credit;
    } else if (code.startsWith('3')) {
      contributedCapital += totals.credit - totals.debit;
    } else if (code.startsWith('4')) {
      const balance = totals.credit - totals.debit;
      if (balance !== 0) revenues.push({ account, code, balance });
    } else if (code.startsWith('5')) {
      const balance = totals.debit - totals.credit;
      if (balance !== 0) expenses.push({ account, code, balance });
    }
  }

  const totalRevenue = revenues.reduce((sum, item) => sum + item.balance, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.balance, 0);
  const netIncome = totalRevenue - totalExpense;
  const endingEquity = contributedCapital + netIncome - drawings;

  const totalAssets = assets.reduce((sum, item) => sum + item.balance, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.balance, 0);
  const totalLiabilitiesAndEquity = totalLiabilities + endingEquity;
  const isBalanced = Math.round(totalAssets) === Math.round(totalLiabilitiesAndEquity);

  const cashBalance = assets.find((a) => a.code === '101')?.balance ?? 0;
  const receivableBalance = assets.find((a) => a.code === '102')?.balance ?? 0;

  // Budget realization calculations based on debit postings
  let opsRealized = 0;
  let equipRealized = 0;
  let lendingRealized = 0;

  for (const entry of entries) {
    const debitCode = getAccountCode(entry.debitAccount);
    if (debitCode === '501' || debitCode === '502') {
      opsRealized += entry.amount;
    } else if (debitCode === '103' || debitCode === '104') {
      equipRealized += entry.amount;
    } else if (debitCode === '102') {
      lendingRealized += entry.amount;
    }
  }

  return {
    assets,
    liabilities,
    revenues,
    expenses,
    contributedCapital,
    drawings,
    totalRevenue,
    totalExpense,
    netIncome,
    endingEquity,
    totalAssets,
    totalLiabilities,
    totalLiabilitiesAndEquity,
    isBalanced,
    cashBalance,
    receivableBalance,
    opsRealized,
    equipRealized,
    lendingRealized,
  };
}

export const AppsSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeApp, setActiveApp] = useState<'institution' | 'reports' | 'ledger' | 'bep'>(
    'institution'
  );

  // --- Shared Ledger State ---
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LEDGER_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as JournalEntry[];
    } catch {
      // ignore
    }
    return SAMPLE_ENTRIES;
  });

  const [reportMeta, setReportMeta] = useState<ReportMetadata>(() => {
    try {
      const saved = localStorage.getItem(REPORT_META_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as ReportMetadata;
    } catch {
      // ignore
    }
    return DEFAULT_REPORT_META;
  });

  // --- Institutional IS State ---
  const [activeRole, setActiveRole] = useState<SystemRole>('auditor');
  const [vouchers, setVouchers] = useState<InstitutionalVoucher[]>(() => {
    try {
      const saved = localStorage.getItem(VOUCHER_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as InstitutionalVoucher[];
    } catch {
      // ignore
    }
    return SAMPLE_VOUCHERS;
  });

  const [budgets, setBudgets] = useState<BudgetLimits>(() => {
    try {
      const saved = localStorage.getItem(BUDGET_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as BudgetLimits;
    } catch {
      // ignore
    }
    return DEFAULT_BUDGETS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(AUDIT_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as AuditLogEntry[];
    } catch {
      // ignore
    }
    return SAMPLE_AUDIT_LOGS;
  });

  // Voucher Form State
  const [vcDate, setVcDate] = useState('2026-09-22');
  const [vcUnit, setVcUnit] = useState('Unit Simpan Pinjam');
  const [vcType, setVcType] = useState<VoucherType>('fee');
  const [vcDescription, setVcDescription] = useState('');
  const [vcAmount, setVcAmount] = useState('450000');

  const [showQuickAdd, setShowQuickAdd] = useState(false);

  // Journal Entry Form State
  const [date, setDate] = useState('2026-09-22');
  const [description, setDescription] = useState('');
  const [debitAccount, setDebitAccount] = useState(ACCOUNT_OPTIONS[0]);
  const [creditAccount, setCreditAccount] = useState(ACCOUNT_OPTIONS[8]);
  const [amountInput, setAmountInput] = useState('500000');

  // --- BEP Calculator State ---
  const [fixedCost, setFixedCost] = useState('3000000');
  const [varCost, setVarCost] = useState('35000');
  const [sellPrice, setSellPrice] = useState('75000');
  const [targetUnits, setTargetUnits] = useState('120');

  useEffect(() => {
    try {
      localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  useEffect(() => {
    try {
      localStorage.setItem(REPORT_META_STORAGE_KEY, JSON.stringify(reportMeta));
    } catch {
      // ignore
    }
  }, [reportMeta]);

  useEffect(() => {
    try {
      localStorage.setItem(VOUCHER_STORAGE_KEY, JSON.stringify(vouchers));
    } catch {
      // ignore
    }
  }, [vouchers]);

  useEffect(() => {
    try {
      localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(budgets));
    } catch {
      // ignore
    }
  }, [budgets]);

  useEffect(() => {
    try {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(auditLogs));
    } catch {
      // ignore
    }
  }, [auditLogs]);

  const statements = useMemo(() => computeFinancialStatements(entries), [entries]);
  const totalNominal = entries.reduce((sum, item) => sum + item.amount, 0);

  const totalBudgetLimit = budgets.ops + budgets.equip + budgets.lending;
  const totalBudgetRealized =
    statements.opsRealized + statements.equipRealized + statements.lendingRealized;
  const overallBudgetPct =
    totalBudgetLimit > 0 ? Math.round((totalBudgetRealized / totalBudgetLimit) * 100) : 0;

  const appendAudit = (action: string, reference: string, amount?: number) => {
    const log: AuditLogEntry = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatNowTimestamp(),
      role: activeRole,
      action,
      reference,
      amount,
    };
    setAuditLogs((prev) => [log, ...prev].slice(0, 30));
  };

  const handleSubmitVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(vcAmount.replace(/\D/g, ''));
    if (!vcDescription.trim() || !numericAmount || numericAmount <= 0) return;

    const { prefix } = mapVoucherAccounts(vcType);
    const seq = String(vouchers.length + 5).padStart(3, '0');
    const voucherCode = `${prefix}-2026-${seq}`;

    const newVoucher: InstitutionalVoucher = {
      id: `vc-${Date.now()}`,
      voucherCode,
      date: vcDate || '2026-09-22',
      unit: vcUnit.trim() || 'Unit Operasional',
      type: vcType,
      description: vcDescription.trim(),
      amount: numericAmount,
      status: 'pending',
      submittedBy: activeRole,
    };

    setVouchers((prev) => [newVoucher, ...prev]);
    appendAudit(t.apps.instStatusPending, voucherCode, numericAmount);
    setVcDescription('');
  };

  const handleApproveAndPostVoucher = (voucher: InstitutionalVoucher) => {
    if (voucher.status !== 'pending') return;
    const mapping = mapVoucherAccounts(voucher.type);

    const postedJournal: JournalEntry = {
      id: `jr-vc-${Date.now()}`,
      date: voucher.date,
      description: `[${voucher.voucherCode}] ${voucher.description} (${voucher.unit})`,
      debitAccount: mapping.debitAccount,
      creditAccount: mapping.creditAccount,
      amount: voucher.amount,
    };

    setEntries((prev) => [postedJournal, ...prev]);
    setVouchers((prev) =>
      prev.map((item) =>
        item.id === voucher.id
          ? { ...item, status: 'posted', reviewedBy: activeRole }
          : item
      )
    );
    appendAudit(t.apps.instApprovePostBtn, voucher.voucherCode, voucher.amount);
  };

  const handleRejectVoucher = (voucher: InstitutionalVoucher) => {
    if (voucher.status !== 'pending') return;
    setVouchers((prev) =>
      prev.map((item) =>
        item.id === voucher.id
          ? { ...item, status: 'rejected', reviewedBy: activeRole }
          : item
      )
    );
    appendAudit(t.apps.instStatusRejected, voucher.voucherCode, voucher.amount);
  };

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amountInput.replace(/\D/g, ''));
    if (!description.trim() || !numericAmount || numericAmount <= 0) return;

    const newEntry: JournalEntry = {
      id: `jr-${Date.now()}`,
      date: date || '2026-09-22',
      description: description.trim(),
      debitAccount,
      creditAccount,
      amount: numericAmount,
    };
    setEntries((prev) => [newEntry, ...prev]);
    appendAudit(t.apps.addEntryBtn, `${debitAccount} -> ${creditAccount}`, numericAmount);
    setDescription('');
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetSamples = () => {
    setEntries(SAMPLE_ENTRIES);
    setReportMeta(DEFAULT_REPORT_META);
    setVouchers(SAMPLE_VOUCHERS);
    setBudgets(DEFAULT_BUDGETS);
    setAuditLogs(SAMPLE_AUDIT_LOGS);
  };

  const handleExportAuditCsv = () => {
    const header = ['Waktu', 'Peran Sistem', 'Aktivitas', 'Referensi', 'Nominal (IDR)'];
    const rows = auditLogs.map((log) => [
      log.timestamp,
      t.apps.instRoles[log.role],
      `"${log.action.replace(/"/g, '""')}"`,
      `"${log.reference.replace(/"/g, '""')}"`,
      log.amount !== undefined ? log.amount.toString() : '',
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'audit_trail_keuangan_lembaga.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJournalCsv = () => {
    const header = ['Tanggal', 'Uraian Transaksi', 'Akun Debit', 'Akun Kredit', 'Nominal (IDR)'];
    const rows = entries.map((e) => [
      e.date,
      `"${e.description.replace(/"/g, '""')}"`,
      `"${e.debitAccount}"`,
      `"${e.creditAccount}"`,
      e.amount.toString(),
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jurnal_umum_sak_etap.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportFinancialReportCsv = () => {
    const lines: string[][] = [
      ['Entitas', `"${reportMeta.entityName.replace(/"/g, '""')}"`, ''],
      ['Periode', `"${reportMeta.period.replace(/"/g, '""')}"`, ''],
      ['Standar', 'SAK ETAP', ''],
      ['', '', ''],
      ['LAPORAN LABA RUGI', 'Akun', 'Nominal (IDR)'],
      ...statements.revenues.map((r) => ['Pendapatan', `"${r.account}"`, r.balance.toString()]),
      ['Total Pendapatan', '', statements.totalRevenue.toString()],
      ...statements.expenses.map((ex) => ['Beban', `"${ex.account}"`, ex.balance.toString()]),
      ['Total Beban', '', statements.totalExpense.toString()],
      [
        statements.netIncome >= 0 ? 'Laba Bersih' : 'Rugi Bersih',
        '',
        statements.netIncome.toString(),
      ],
      ['', '', ''],
      ['LAPORAN PERUBAHAN EKUITAS', 'Komponen', 'Nominal (IDR)'],
      ['Modal Disetor Pemilik', '', statements.contributedCapital.toString()],
      ['Laba / Rugi Bersih', '', statements.netIncome.toString()],
      ['Prive Pemilik', '', (-statements.drawings).toString()],
      ['Modal Akhir Pemilik', '', statements.endingEquity.toString()],
      ['', '', ''],
      ['LAPORAN POSISI KEUANGAN (NERACA)', 'Akun', 'Saldo (IDR)'],
      ...statements.assets.map((a) => ['Aset', `"${a.account}"`, a.balance.toString()]),
      ['Total Aset', '', statements.totalAssets.toString()],
      ...statements.liabilities.map((l) => ['Liabilitas', `"${l.account}"`, l.balance.toString()]),
      ['Total Liabilitas', '', statements.totalLiabilities.toString()],
      ['Ekuitas Akhir', 'Modal Akhir Pemilik', statements.endingEquity.toString()],
      ['Total Liabilitas & Ekuitas', '', statements.totalLiabilitiesAndEquity.toString()],
    ];

    const csv = lines.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'laporan_keuangan_sak_etap.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  // BEP Math
  const numFixed = Math.max(0, Number(fixedCost) || 0);
  const numVar = Math.max(0, Number(varCost) || 0);
  const numPrice = Math.max(0, Number(sellPrice) || 0);
  const numTarget = Math.max(0, Number(targetUnits) || 0);

  const contributionMargin = numPrice - numVar;
  const isValidBep = numPrice > numVar && numPrice > 0;
  const marginRatio = numPrice > 0 ? (contributionMargin / numPrice) * 100 : 0;
  const bepUnits = isValidBep ? Math.ceil(numFixed / contributionMargin) : 0;
  const bepRevenue = isValidBep ? bepUnits * numPrice : 0;
  const projectedRevenue = numTarget * numPrice;
  const projectedProfit = numTarget * contributionMargin - numFixed;

  const voucherTypeLabels: Record<VoucherType, string> = {
    deposit: t.apps.instTypeDeposit,
    fee: t.apps.instTypeFee,
    lending: t.apps.instTypeLending,
    expense: t.apps.instTypeExpense,
    payDebt: t.apps.instTypePayDebt,
  };

  const budgetRows = [
    {
      key: 'ops' as const,
      label: t.apps.instBudgetOpsLabel,
      limit: budgets.ops,
      realized: statements.opsRealized,
    },
    {
      key: 'equip' as const,
      label: t.apps.instBudgetEquipLabel,
      limit: budgets.equip,
      realized: statements.equipRealized,
    },
    {
      key: 'lending' as const,
      label: t.apps.instBudgetLendingLabel,
      limit: budgets.lending,
      realized: statements.lendingRealized,
    },
  ];

  const renderTransactionForm = () => (
    <form
      onSubmit={handleAddEntry}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-xs sm:text-sm items-end"
    >
      <div className="lg:col-span-2">
        <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
          {t.apps.dateLabel}
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-xs font-mono focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
        />
      </div>

      <div className="lg:col-span-3">
        <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
          {t.apps.descLabel}
        </label>
        <input
          type="text"
          required
          placeholder={t.apps.descPlaceholder}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-xs focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
        />
      </div>

      <div className="lg:col-span-2">
        <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
          {t.apps.debitAccLabel}
        </label>
        <select
          value={debitAccount}
          onChange={(e) => setDebitAccount(e.target.value)}
          className="w-full px-2.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-xs focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
        >
          {ACCOUNT_OPTIONS.map((acc) => (
            <option key={acc} value={acc}>
              {acc}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-2">
        <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
          {t.apps.creditAccLabel}
        </label>
        <select
          value={creditAccount}
          onChange={(e) => setCreditAccount(e.target.value)}
          className="w-full px-2.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-xs focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
        >
          {ACCOUNT_OPTIONS.map((acc) => (
            <option key={acc} value={acc}>
              {acc}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-2">
        <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
          {t.apps.amountLabel}
        </label>
        <input
          type="number"
          min={1000}
          step={1000}
          required
          value={amountInput}
          onChange={(e) => setAmountInput(e.target.value)}
          className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-xs font-mono tabular-nums focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
        />
      </div>

      <div className="lg:col-span-1">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap"
          title={t.apps.addEntryBtn}
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="lg:hidden">{t.apps.addEntryBtn}</span>
        </button>
      </div>
    </form>
  );

  return (
    <section
      id="apps"
      className="py-16 lg:py-24 bg-[#F8F6EF] dark:bg-[#141614] border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {/* Editorial Header + App Switcher + PWA Install */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                  {t.apps.kicker}
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {t.apps.title}
                </h2>
                <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                  {t.apps.subtitle}
                </p>
              </div>

              <div className="shrink-0">
                <PWAInstallButton variant="card" />
              </div>
            </div>

            {/* Unified 4-Module Switcher */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDE7DA] dark:bg-[#222622] rounded-lg self-start">
              <button
                type="button"
                onClick={() => setActiveApp('institution')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'institution'
                    ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                    : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                <span>{t.apps.tabInstitution}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveApp('reports')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'reports'
                    ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                    : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                <span>{t.apps.tabReports}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveApp('ledger')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'ledger'
                    ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                    : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                }`}
              >
                <BookOpenCheck className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                <span>{t.apps.tabLedger}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveApp('bep')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'bep'
                    ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                    : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                }`}
              >
                <Calculator className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                <span>{t.apps.tabBep}</span>
              </button>
            </div>
          </div>

          {/* App 0: Integrated Information Systems + Accounting + Institutional Finance */}
          {activeApp === 'institution' && (
            <div className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-8 space-y-8">
              {/* Header + RBAC Role Context + Reset/Export */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-5">
                <div className="space-y-1 max-w-2xl">
                  <h3 className="font-display text-xl font-semibold text-[#252522] dark:text-[#F8F6EF]">
                    {t.apps.instTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.instDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetSamples}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] bg-[#F8F6EF] dark:bg-[#222622] hover:text-[#252522] dark:hover:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.apps.resetSampleBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportAuditCsv}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.apps.instExportAuditBtn}</span>
                  </button>
                </div>
              </div>

              {/* Entity + Period + System RBAC Role Switcher */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                    {t.apps.entityLabel}
                  </label>
                  <input
                    type="text"
                    value={reportMeta.entityName}
                    onChange={(e) =>
                      setReportMeta((prev) => ({ ...prev, entityName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-xs sm:text-sm font-medium text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                    {t.apps.periodLabel}
                  </label>
                  <input
                    type="text"
                    value={reportMeta.period}
                    onChange={(e) =>
                      setReportMeta((prev) => ({ ...prev, period: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-xs sm:text-sm font-medium text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                    {t.apps.instRoleLabel}
                  </label>
                  <select
                    value={activeRole}
                    onChange={(e) => setActiveRole(e.target.value as SystemRole)}
                    className="w-full px-3 py-2 bg-[#EEF3EE] dark:bg-[#19221B] border border-[#D4DFD5] dark:border-[#2B372D] rounded-lg text-xs sm:text-sm font-semibold text-[#315B4D] dark:text-[#A9BBAA] focus:outline-hidden"
                  >
                    <option value="staff">{t.apps.instRoles.staff}</option>
                    <option value="auditor">{t.apps.instRoles.auditor}</option>
                    <option value="leader">{t.apps.instRoles.leader}</option>
                  </select>
                </div>
              </div>

              {/* 4-Column Unboxed Institutional Finance KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4 px-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A]">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.instCashBalanceLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(statements.cashBalance)}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.instReceivableLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(statements.receivableBalance)}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.instBudgetUsageLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {overallBudgetPct}%
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.instAuditStatusLabel}
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                      statements.isBalanced
                        ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {statements.isBalanced ? (
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>
                      {statements.isBalanced ? t.apps.balancedText : t.apps.balanceParityDiff}
                    </span>
                  </div>
                </div>
              </div>

              {/* Section A: Voucher Submission + Budget Ceiling Monitor */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Institutional Voucher Submission Form */}
                <form
                  onSubmit={handleSubmitVoucher}
                  className="lg:col-span-6 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                    <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                      {t.apps.instSubmitHeading}
                    </h4>
                    <span className="text-[11px] font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                      {t.apps.instRoles[activeRole]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                        {t.apps.dateLabel}
                      </label>
                      <input
                        type="date"
                        value={vcDate}
                        onChange={(e) => setVcDate(e.target.value)}
                        className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] font-mono focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                        {t.apps.instUnitLabel}
                      </label>
                      <input
                        type="text"
                        value={vcUnit}
                        onChange={(e) => setVcUnit(e.target.value)}
                        className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                        {t.apps.instTypeLabel}
                      </label>
                      <select
                        value={vcType}
                        onChange={(e) => setVcType(e.target.value as VoucherType)}
                        className="w-full px-2.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      >
                        <option value="deposit">{t.apps.instTypeDeposit}</option>
                        <option value="fee">{t.apps.instTypeFee}</option>
                        <option value="lending">{t.apps.instTypeLending}</option>
                        <option value="expense">{t.apps.instTypeExpense}</option>
                        <option value="payDebt">{t.apps.instTypePayDebt}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                        {t.apps.amountLabel}
                      </label>
                      <input
                        type="number"
                        min={1000}
                        step={1000}
                        required
                        value={vcAmount}
                        onChange={(e) => setVcAmount(e.target.value)}
                        className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] font-mono tabular-nums focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      />
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                      {t.apps.descLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.apps.descPlaceholder}
                      value={vcDescription}
                      onChange={(e) => setVcDescription(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                    />
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-[#6E6B62] dark:text-[#8E938B]">
                      {mapVoucherAccounts(vcType).debitAccount} →{' '}
                      {mapVoucherAccounts(vcType).creditAccount}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.apps.instSubmitBtn}</span>
                    </button>
                  </div>
                </form>

                {/* Right: Live Institutional Budget Ceiling vs Realization */}
                <div className="lg:col-span-6 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                    <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                      {t.apps.instBudgetHeading}
                    </h4>
                    <span className="text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                      {reportMeta.period}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {budgetRows.map((row) => {
                      const pct = row.limit > 0 ? Math.round((row.realized / row.limit) * 100) : 0;
                      const isOver = pct > 100;
                      const isWarn = pct >= 80 && pct <= 100;

                      return (
                        <div key={row.key} className="space-y-1.5 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-medium text-[#252522] dark:text-[#F8F6EF]">
                              {row.label}
                            </span>
                            <span
                              className={`font-mono font-semibold ${
                                isOver
                                  ? 'text-red-700 dark:text-red-400'
                                  : isWarn
                                    ? 'text-amber-700 dark:text-amber-300'
                                    : 'text-[#315B4D] dark:text-[#A9BBAA]'
                              }`}
                            >
                              {pct}% ·{' '}
                              {isOver
                                ? t.apps.instBudgetStatusOver
                                : isWarn
                                  ? t.apps.instBudgetStatusWarn
                                  : t.apps.instBudgetStatusOk}
                            </span>
                          </div>

                          <div className="h-1.5 w-full rounded-full bg-[#EDE7DA] dark:bg-[#2A2F2A] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isOver
                                  ? 'bg-red-600 dark:bg-red-400'
                                  : isWarn
                                    ? 'bg-amber-600 dark:bg-amber-400'
                                    : 'bg-[#315B4D] dark:bg-[#A9BBAA]'
                              }`}
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5A5852] dark:text-[#B2B5AE]">
                            <span className="font-mono tabular-nums">
                              {t.apps.instBudgetRealizedLabel}: {formatIdr(row.realized)}
                            </span>
                            <label className="inline-flex items-center gap-1.5">
                              <span>{t.apps.instBudgetLimitLabel}:</span>
                              <input
                                type="number"
                                min={100000}
                                step={100000}
                                value={row.limit}
                                onChange={(e) => {
                                  const nextVal = Math.max(0, Number(e.target.value) || 0);
                                  setBudgets((prev) => ({ ...prev, [row.key]: nextVal }));
                                }}
                                className="w-28 px-2 py-0.5 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded text-right font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]"
                              />
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Section B: Verification Queue & Information System Audit Trail */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Verification Queue */}
                <div className="lg:col-span-7 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden">
                  <div className="px-5 py-3.5 bg-[#F8F6EF] dark:bg-[#222622] border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                      {t.apps.instQueueHeading}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setActiveApp('reports')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline whitespace-nowrap"
                    >
                      <span>{t.apps.instViewReportsBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#E9E2D5] dark:divide-[#2A2F2A]">
                    {vouchers.length === 0 ? (
                      <div className="p-6 text-center text-xs text-[#6E6B62] dark:text-[#8E938B]">
                        {t.apps.instEmptyQueue}
                      </div>
                    ) : (
                      vouchers.map((voucher) => (
                        <div
                          key={voucher.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#5A5852] dark:text-[#B2B5AE]">
                              <span className="font-semibold text-[#252522] dark:text-[#F8F6EF]">
                                {voucher.voucherCode}
                              </span>
                              <span>·</span>
                              <span>{voucher.date}</span>
                              <span>·</span>
                              <span>{voucher.unit}</span>
                            </div>
                            <div className="font-medium text-sm text-[#252522] dark:text-[#F8F6EF]">
                              {voucher.description}
                            </div>
                            <div className="text-[11px] text-[#5A5852] dark:text-[#B2B5AE]">
                              {voucherTypeLabels[voucher.type]} ·{' '}
                              <span className="font-mono font-semibold text-[#252522] dark:text-[#F8F6EF] tabular-nums">
                                {formatIdr(voucher.amount)}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {voucher.status === 'pending' ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleApproveAndPostVoucher(voucher)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{t.apps.instApprovePostBtn}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRejectVoucher(voucher)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-950/50 border border-red-200 dark:border-red-900/50 rounded-lg transition-colors"
                                >
                                  <X className="w-3.5 h-3.5" />
                                  <span>{t.apps.instRejectBtn}</span>
                                </button>
                              </>
                            ) : (
                              <span
                                className={`inline-flex items-center gap-1.5 font-semibold ${
                                  voucher.status === 'posted'
                                    ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                                    : 'text-red-700 dark:text-red-400'
                                }`}
                              >
                                {voucher.status === 'posted' ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <span>
                                  {voucher.status === 'posted'
                                    ? t.apps.instStatusPosted
                                    : t.apps.instStatusRejected}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Information System Audit Trail */}
                <div className="lg:col-span-5 rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden">
                  <div className="px-5 py-3.5 bg-[#F8F6EF] dark:bg-[#222622] border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF] inline-flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      <span>{t.apps.instAuditTrailHeading}</span>
                    </h4>
                  </div>

                  <div className="divide-y divide-[#E9E2D5] dark:divide-[#2A2F2A] max-h-80 overflow-y-auto">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="px-4 py-3 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#5A5852] dark:text-[#B2B5AE]">
                          <span>{log.timestamp}</span>
                          <span className="font-semibold text-[#315B4D] dark:text-[#A9BBAA]">
                            {t.apps.instRoles[log.role]}
                          </span>
                        </div>
                        <div className="font-medium text-[#252522] dark:text-[#F8F6EF]">
                          {log.action}
                        </div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#6E6B62] dark:text-[#8E938B]">
                          <span>{log.reference}</span>
                          {log.amount !== undefined && (
                            <span className="tabular-nums font-semibold text-[#252522] dark:text-[#E2E6DF]">
                              {formatIdr(log.amount)}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* App 1: Automated SAK ETAP Financial Statements */}
          {activeApp === 'reports' && (
            <div className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-8 space-y-8">
              {/* Header & Actions */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-5">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-semibold text-[#252522] dark:text-[#F8F6EF]">
                    {t.apps.reportsTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.reportsDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowQuickAdd((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#315B4D] dark:text-[#A9BBAA] bg-[#EEF3EE] dark:bg-[#19221B] hover:bg-[#E1EBE1] dark:hover:bg-[#212D24] border border-[#D4DFD5] dark:border-[#2B372D] rounded-lg transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{showQuickAdd ? t.apps.closeQuickAddBtn : t.apps.quickAddBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetSamples}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] bg-[#F8F6EF] dark:bg-[#222622] hover:text-[#252522] dark:hover:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.apps.resetSampleBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportFinancialReportCsv}
                    disabled={entries.length === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] disabled:opacity-50 rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.apps.exportReportCsvBtn}</span>
                  </button>
                </div>
              </div>

              {/* Editable Entity & Period Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                    {t.apps.entityLabel}
                  </label>
                  <input
                    type="text"
                    value={reportMeta.entityName}
                    onChange={(e) =>
                      setReportMeta((prev) => ({ ...prev, entityName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-xs sm:text-sm font-medium text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] mb-1">
                    {t.apps.periodLabel}
                  </label>
                  <input
                    type="text"
                    value={reportMeta.period}
                    onChange={(e) =>
                      setReportMeta((prev) => ({ ...prev, period: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-xs sm:text-sm font-medium text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                  />
                </div>
              </div>

              {/* Optional Inline Quick Transaction Recorder */}
              {showQuickAdd && (
                <div className="p-4 sm:p-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-3">
                  {renderTransactionForm()}
                </div>
              )}

              {/* 4-Column Unboxed Financial Statement KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4 px-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A]">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.totalRevenueLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(statements.totalRevenue)}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.totalExpenseLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(statements.totalExpense)}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {statements.netIncome >= 0 ? t.apps.netIncomeLabel : t.apps.netLossLabel}
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-lg font-bold font-mono tabular-nums ${
                      statements.netIncome >= 0
                        ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {statements.netIncome >= 0 ? (
                      <TrendingUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <TrendingDown className="w-4 h-4 shrink-0" />
                    )}
                    <span>{formatIdr(statements.netIncome)}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.totalAssetsLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(statements.totalAssets)}
                  </div>
                </div>
              </div>

              {/* Dual-Column Financial Statements Document Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Income Statement + Statement of Changes in Equity */}
                <div className="lg:col-span-6 space-y-6">
                  {/* 1. Laporan Laba Rugi */}
                  <div className="rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#F8F6EF] dark:bg-[#222622] border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                        {t.apps.incomeStatementTitle}
                      </h4>
                      <span className="text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        {reportMeta.period}
                      </span>
                    </div>

                    <div className="p-5 space-y-5 text-xs sm:text-sm">
                      {/* Revenues */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#315B4D] dark:text-[#A9BBAA] font-semibold">
                          {t.apps.revenuesHeading}
                        </div>
                        {statements.revenues.length === 0 ? (
                          <div className="text-xs text-[#6E6B62] dark:text-[#8E938B] italic py-1">
                            {t.apps.noStatementActivity}
                          </div>
                        ) : (
                          statements.revenues.map((item) => (
                            <div
                              key={item.account}
                              className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]"
                            >
                              <span>{item.account}</span>
                              <span className="font-mono tabular-nums text-right whitespace-nowrap">
                                {formatIdr(item.balance)}
                              </span>
                            </div>
                          ))
                        )}
                        <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E9E2D5] dark:border-[#2A2F2A] font-semibold text-[#252522] dark:text-[#F8F6EF]">
                          <span>{t.apps.totalRevenueLabel}</span>
                          <span className="font-mono tabular-nums text-right whitespace-nowrap">
                            {formatIdr(statements.totalRevenue)}
                          </span>
                        </div>
                      </div>

                      {/* Expenses */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#5B5242] dark:text-[#D9CEBC] font-semibold">
                          {t.apps.expensesHeading}
                        </div>
                        {statements.expenses.length === 0 ? (
                          <div className="text-xs text-[#6E6B62] dark:text-[#8E938B] italic py-1">
                            {t.apps.noStatementActivity}
                          </div>
                        ) : (
                          statements.expenses.map((item) => (
                            <div
                              key={item.account}
                              className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]"
                            >
                              <span>{item.account}</span>
                              <span className="font-mono tabular-nums text-right whitespace-nowrap">
                                ({formatIdr(item.balance)})
                              </span>
                            </div>
                          ))
                        )}
                        <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E9E2D5] dark:border-[#2A2F2A] font-semibold text-[#252522] dark:text-[#F8F6EF]">
                          <span>{t.apps.totalExpenseLabel}</span>
                          <span className="font-mono tabular-nums text-right whitespace-nowrap">
                            ({formatIdr(statements.totalExpense)})
                          </span>
                        </div>
                      </div>

                      {/* Net Income / Loss Total */}
                      <div className="flex items-center justify-between gap-4 pt-3 border-t-2 border-b-2 border-double border-[#315B4D]/40 dark:border-[#A9BBAA]/40 py-2.5 font-bold">
                        <span className="text-[#252522] dark:text-[#F8F6EF]">
                          {statements.netIncome >= 0 ? t.apps.netIncomeLabel : t.apps.netLossLabel}
                        </span>
                        <span
                          className={`font-mono tabular-nums text-right whitespace-nowrap ${
                            statements.netIncome >= 0
                              ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                              : 'text-red-700 dark:text-red-400'
                          }`}
                        >
                          {formatIdr(statements.netIncome)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 2. Laporan Perubahan Ekuitas */}
                  <div className="rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#F8F6EF] dark:bg-[#222622] border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                        {t.apps.equityStatementTitle}
                      </h4>
                      <span className="text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        SAK ETAP
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5 text-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]">
                        <span>{t.apps.capitalContributedLabel}</span>
                        <span className="font-mono tabular-nums text-right whitespace-nowrap">
                          {formatIdr(statements.contributedCapital)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]">
                        <span>
                          {statements.netIncome >= 0 ? t.apps.netIncomeLabel : t.apps.netLossLabel}
                        </span>
                        <span
                          className={`font-mono tabular-nums text-right whitespace-nowrap ${
                            statements.netIncome >= 0
                              ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                              : 'text-red-700 dark:text-red-400'
                          }`}
                        >
                          {statements.netIncome >= 0
                            ? `+${formatIdr(statements.netIncome)}`
                            : formatIdr(statements.netIncome)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]">
                        <span>{t.apps.drawingsLabel}</span>
                        <span className="font-mono tabular-nums text-right whitespace-nowrap">
                          {statements.drawings > 0
                            ? `(${formatIdr(statements.drawings)})`
                            : formatIdr(0)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-3 mt-1 border-t-2 border-b-2 border-double border-[#315B4D]/40 dark:border-[#A9BBAA]/40 py-2.5 font-bold text-[#252522] dark:text-[#F8F6EF]">
                        <span>{t.apps.endingEquityLabel}</span>
                        <span className="font-mono tabular-nums text-right whitespace-nowrap text-[#315B4D] dark:text-[#A9BBAA]">
                          {formatIdr(statements.endingEquity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Statement of Financial Position (Balance Sheet) */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-xl border border-[#E9E2D5] dark:border-[#2A2F2A] overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#F8F6EF] dark:bg-[#222622] border-b border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#252522] dark:text-[#F8F6EF]">
                        {t.apps.balanceSheetTitle}
                      </h4>
                      <span className="text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        {reportMeta.entityName}
                      </span>
                    </div>

                    <div className="p-5 space-y-6 text-xs sm:text-sm">
                      {/* Assets */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#315B4D] dark:text-[#A9BBAA] font-semibold">
                          {t.apps.assetsHeading}
                        </div>
                        {statements.assets.length === 0 ? (
                          <div className="text-xs text-[#6E6B62] dark:text-[#8E938B] italic py-1">
                            {t.apps.noStatementActivity}
                          </div>
                        ) : (
                          statements.assets.map((item) => (
                            <div
                              key={item.account}
                              className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]"
                            >
                              <span>{item.account}</span>
                              <span className="font-mono tabular-nums text-right whitespace-nowrap">
                                {formatIdr(item.balance)}
                              </span>
                            </div>
                          ))
                        )}
                        <div className="flex items-center justify-between gap-4 pt-2.5 border-t-2 border-b-2 border-double border-[#315B4D]/40 dark:border-[#A9BBAA]/40 py-2 font-bold text-[#252522] dark:text-[#F8F6EF]">
                          <span>{t.apps.totalAssetsLabel}</span>
                          <span className="font-mono tabular-nums text-right whitespace-nowrap text-[#315B4D] dark:text-[#A9BBAA]">
                            {formatIdr(statements.totalAssets)}
                          </span>
                        </div>
                      </div>

                      {/* Liabilities */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#5B5242] dark:text-[#D9CEBC] font-semibold">
                          {t.apps.liabilitiesHeading}
                        </div>
                        {statements.liabilities.length === 0 ? (
                          <div className="text-xs text-[#6E6B62] dark:text-[#8E938B] italic py-1">
                            {t.apps.noStatementActivity}
                          </div>
                        ) : (
                          statements.liabilities.map((item) => (
                            <div
                              key={item.account}
                              className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]"
                            >
                              <span>{item.account}</span>
                              <span className="font-mono tabular-nums text-right whitespace-nowrap">
                                {formatIdr(item.balance)}
                              </span>
                            </div>
                          ))
                        )}
                        <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E9E2D5] dark:border-[#2A2F2A] font-semibold text-[#252522] dark:text-[#F8F6EF]">
                          <span>{t.apps.totalLiabilitiesLabel}</span>
                          <span className="font-mono tabular-nums text-right whitespace-nowrap">
                            {formatIdr(statements.totalLiabilities)}
                          </span>
                        </div>
                      </div>

                      {/* Ending Equity */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#5B5242] dark:text-[#D9CEBC] font-semibold">
                          {t.apps.equityHeading}
                        </div>
                        <div className="flex items-center justify-between gap-4 py-1 text-[#252522] dark:text-[#E2E6DF]">
                          <span>{t.apps.endingEquityLabel}</span>
                          <span className="font-mono tabular-nums text-right whitespace-nowrap">
                            {formatIdr(statements.endingEquity)}
                          </span>
                        </div>
                      </div>

                      {/* Total Liabilities + Equity */}
                      <div className="flex items-center justify-between gap-4 pt-2.5 border-t-2 border-b-2 border-double border-[#315B4D]/40 dark:border-[#A9BBAA]/40 py-2.5 font-bold text-[#252522] dark:text-[#F8F6EF]">
                        <span>{t.apps.totalLiabEquityLabel}</span>
                        <span className="font-mono tabular-nums text-right whitespace-nowrap text-[#315B4D] dark:text-[#A9BBAA]">
                          {formatIdr(statements.totalLiabilitiesAndEquity)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Accounting Equation Verification Bar + Link to Journal */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#EEF3EE] dark:bg-[#19221B] border border-[#D4DFD5] dark:border-[#2B372D]">
                    <div
                      className={`inline-flex items-center gap-2 text-xs font-semibold ${
                        statements.isBalanced
                          ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                          : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {statements.isBalanced ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span>
                        {statements.isBalanced
                          ? t.apps.balanceParityOk
                          : t.apps.balanceParityDiff}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveApp('ledger')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>{t.apps.openLedgerBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* App 2: Double-Entry General Journal Ledger */}
          {activeApp === 'ledger' && (
            <div className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-8 space-y-8">
              {/* App Subheader & Actions */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-5">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-semibold text-[#252522] dark:text-[#F8F6EF]">
                    {t.apps.ledgerTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.ledgerDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetSamples}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] bg-[#F8F6EF] dark:bg-[#222622] hover:text-[#252522] dark:hover:text-[#F8F6EF] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.apps.resetSampleBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJournalCsv}
                    disabled={entries.length === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] disabled:opacity-50 rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.apps.exportCsvBtn}</span>
                  </button>
                </div>
              </div>

              {/* 4-Column Unboxed Financial Summary */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4 px-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A]">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.totalEntriesLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {entries.length}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.totalDebitLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(totalNominal)}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.totalCreditLabel}
                  </div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                    {formatIdr(totalNominal)}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.apps.balanceStatusLabel}
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#315B4D] dark:text-[#A9BBAA]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t.apps.balancedText}</span>
                  </div>
                </div>
              </div>

              {/* Transaction Entry Form */}
              {renderTransactionForm()}

              {/* General Journal Ledger Table */}
              <div className="overflow-x-auto border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#F8F6EF] dark:bg-[#222622] border-b border-[#E9E2D5] dark:border-[#2A2F2A] text-[11px] font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                      <th className="py-3 px-4 font-semibold">{t.apps.tableDate}</th>
                      <th className="py-3 px-4 font-semibold">{t.apps.tableDesc}</th>
                      <th className="py-3 px-4 font-semibold">{t.apps.tableDebit}</th>
                      <th className="py-3 px-4 font-semibold">{t.apps.tableCredit}</th>
                      <th className="py-3 px-4 font-semibold text-right">{t.apps.tableAmount}</th>
                      <th className="py-3 px-3 w-10" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E2D5] dark:divide-[#2A2F2A]">
                    {entries.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-8 px-4 text-center text-xs text-[#6E6B62] dark:text-[#8E938B]"
                        >
                          {t.apps.emptyLedger}
                        </td>
                      </tr>
                    ) : (
                      entries.map((entry) => (
                        <tr
                          key={entry.id}
                          className="hover:bg-[#F8F6EF]/60 dark:hover:bg-[#222622]/60 transition-colors"
                        >
                          <td className="py-3 px-4 font-mono text-xs tabular-nums text-[#5A5852] dark:text-[#B2B5AE] whitespace-nowrap">
                            {entry.date}
                          </td>
                          <td className="py-3 px-4 font-medium text-[#252522] dark:text-[#F8F6EF]">
                            {entry.description}
                          </td>
                          <td className="py-3 px-4 text-xs text-[#315B4D] dark:text-[#A9BBAA] font-medium whitespace-nowrap">
                            {entry.debitAccount}
                          </td>
                          <td className="py-3 px-4 text-xs text-[#5B5242] dark:text-[#D9CEBC] whitespace-nowrap">
                            {entry.creditAccount}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs font-semibold tabular-nums text-right text-[#252522] dark:text-[#F8F6EF] whitespace-nowrap">
                            {formatIdr(entry.amount)}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteEntry(entry.id)}
                              className="p-1 text-[#7C7970] hover:text-red-600 dark:hover:text-red-400 rounded transition-colors"
                              aria-label={`Delete ${entry.description}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* App 3: Break-Even Point & Margin Calculator */}
          {activeApp === 'bep' && (
            <div className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-8 space-y-8">
              <div className="border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-5 space-y-1">
                <h3 className="font-display text-xl font-semibold text-[#252522] dark:text-[#F8F6EF]">
                  {t.apps.bepTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A5852] dark:text-[#B2B5AE]">
                  {t.apps.bepDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Input Controls */}
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5">
                      {t.apps.fixedCostLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={50000}
                      value={fixedCost}
                      onChange={(e) => setFixedCost(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-sm font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5">
                      {t.apps.varCostLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      value={varCost}
                      onChange={(e) => setVarCost(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-sm font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5">
                      {t.apps.sellPriceLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      value={sellPrice}
                      onChange={(e) => setSellPrice(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-sm font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5">
                      {t.apps.targetUnitsLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={5}
                      value={targetUnits}
                      onChange={(e) => setTargetUnits(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-sm font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                    />
                  </div>
                </div>

                {/* Live Calculation Results */}
                <div className="lg:col-span-7 space-y-4">
                  {!isValidBep && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-800 dark:text-amber-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{t.apps.bepInvalidWarning}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-[#EEF3EE] dark:bg-[#19221B] border border-[#D4DFD5] dark:border-[#2B372D] space-y-1">
                      <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                        {t.apps.bepUnitLabel}
                      </div>
                      <div className="font-display text-2xl font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                        {isValidBep ? `${bepUnits.toLocaleString('id-ID')} unit` : '—'}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-[#F4EFE5] dark:bg-[#201E19] border border-[#E9E2D5] dark:border-[#333028] space-y-1">
                      <div className="text-xs font-mono text-[#5B5242] dark:text-[#D9CEBC]">
                        {t.apps.bepRevenueLabel}
                      </div>
                      <div className="font-display text-2xl font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                        {isValidBep ? formatIdr(bepRevenue) : '—'}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-1">
                      <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.apps.marginPerUnitLabel}
                      </div>
                      <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                        {formatIdr(contributionMargin)}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-1">
                      <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.apps.marginRatioLabel}
                      </div>
                      <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                        {marginRatio.toFixed(1)}%
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-1">
                      <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.apps.estRevenueLabel}
                      </div>
                      <div className="text-lg font-bold font-mono tabular-nums text-[#252522] dark:text-[#F8F6EF]">
                        {formatIdr(projectedRevenue)}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-1">
                      <div className="text-xs font-mono text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.apps.estProfitLabel}
                      </div>
                      <div
                        className={`text-lg font-bold font-mono tabular-nums ${
                          projectedProfit >= 0
                            ? 'text-[#315B4D] dark:text-[#A9BBAA]'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {projectedProfit >= 0
                          ? `+${formatIdr(projectedProfit)}`
                          : formatIdr(projectedProfit)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
