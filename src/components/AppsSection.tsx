import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  BookOpenCheck,
  Calculator,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertCircle,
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

const LEDGER_STORAGE_KEY = 'salwa_ais_ledger_v1';

const ACCOUNT_OPTIONS = [
  '101 · Kas',
  '102 · Piutang Usaha',
  '103 · Perlengkapan Kantor',
  '104 · Peralatan & Sistem',
  '201 · Utang Usaha',
  '301 · Modal Pemilik',
  '401 · Pendapatan Jasa',
  '501 · Beban Operasional',
];

const SAMPLE_ENTRIES: JournalEntry[] = [
  {
    id: 'jr-1',
    date: '2026-09-01',
    description: 'Setoran modal awal usaha jasa pembukuan',
    debitAccount: '101 · Kas',
    creditAccount: '301 · Modal Pemilik',
    amount: 5000000,
  },
  {
    id: 'jr-2',
    date: '2026-09-04',
    description: 'Pembelian perangkat lunak & perlengkapan arsip',
    debitAccount: '103 · Perlengkapan Kantor',
    creditAccount: '101 · Kas',
    amount: 750000,
  },
  {
    id: 'jr-3',
    date: '2026-09-10',
    description: 'Pendapatan jasa rekonsiliasi laporan keuangan UMKM',
    debitAccount: '101 · Kas',
    creditAccount: '401 · Pendapatan Jasa',
    amount: 1250000,
  },
];

function formatIdr(value: number): string {
  return `Rp ${Math.round(value).toLocaleString('id-ID')}`;
}

export const AppsSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeApp, setActiveApp] = useState<'ledger' | 'bep'>('ledger');

  // --- App 1: Double-Entry Journal Ledger ---
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LEDGER_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as JournalEntry[];
    } catch {
      // ignore
    }
    return SAMPLE_ENTRIES;
  });

  const [date, setDate] = useState('2026-09-15');
  const [description, setDescription] = useState('');
  const [debitAccount, setDebitAccount] = useState(ACCOUNT_OPTIONS[0]);
  const [creditAccount, setCreditAccount] = useState(ACCOUNT_OPTIONS[6]);
  const [amountInput, setAmountInput] = useState('500000');

  // --- App 2: Break-Even Point Calculator ---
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

  const totalNominal = entries.reduce((sum, item) => sum + item.amount, 0);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amountInput.replace(/\D/g, ''));
    if (!description.trim() || !numericAmount || numericAmount <= 0) return;

    const newEntry: JournalEntry = {
      id: `jr-${Date.now()}`,
      date: date || '2026-09-15',
      description: description.trim(),
      debitAccount,
      creditAccount,
      amount: numericAmount,
    };
    setEntries((prev) => [newEntry, ...prev]);
    setDescription('');
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetSamples = () => {
    setEntries(SAMPLE_ENTRIES);
  };

  const handleExportCsv = () => {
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

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex items-center gap-1 p-1 bg-[#EDE7DA] dark:bg-[#222622] rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveApp('ledger')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeApp === 'bep'
                      ? 'bg-white dark:bg-[#141614] text-[#252522] dark:text-[#F8F6EF] shadow-2xs font-semibold'
                      : 'text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]'
                  }`}
                >
                  <Calculator className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
                  <span>{t.apps.tabBep}</span>
                </button>
              </div>

              <PWAInstallButton variant="card" />
            </div>
          </div>

          {/* Interactive Application Workspace */}
          {activeApp === 'ledger' ? (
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
                    onClick={handleExportCsv}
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
              <form onSubmit={handleAddEntry} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-xs sm:text-sm items-end">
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
                        <td colSpan={6} className="py-8 px-4 text-center text-xs text-[#6E6B62] dark:text-[#8E938B]">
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
          ) : (
            /* App 2: Break-Even Point & Margin Calculator */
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
                        {projectedProfit >= 0 ? `+${formatIdr(projectedProfit)}` : formatIdr(projectedProfit)}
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
