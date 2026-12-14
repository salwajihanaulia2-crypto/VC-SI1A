import { TranslationBundle } from '../i18n/translations';
import { personalInfo } from '../data/portfolioData';
import { EditableContactChannels, loadContactChannels } from './contactStorage';
import {
  AchievementItem,
  ExperienceItem,
  Project,
  SkillItem,
} from '../types';

export const PORTFOLIO_STORAGE_KEYS = [
  'salwa_skills_state_v2',
  'salwa_projects_state_v2',
  'salwa_custom_experience_v1',
  'salwa_custom_achievements_v1',
  'salwa_custom_testimonials_v1',
  'salwa_contact_channels_v2',
  'salwa_ais_ledger_v1',
  'salwa_ais_report_meta_v1',
  'salwa_ais_vouchers_v1',
  'salwa_ais_budgets_v1',
  'salwa_ais_audit_v1',
  'salwa_portfolio_lang_v1',
  'salwa_theme_v1',
] as const;

export const LAST_SAVED_STORAGE_KEY = 'salwa_portfolio_last_saved_v1';

interface PortfolioSnapshotFile {
  app: string;
  version: number;
  savedAt: string;
  data: Record<string, unknown>;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore
  }
  return fallback;
}

export function getLastSavedTimestamp(): string | null {
  try {
    return localStorage.getItem(LAST_SAVED_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function markPortfolioSavedNow(): string {
  const iso = new Date().toISOString();
  try {
    localStorage.setItem(LAST_SAVED_STORAGE_KEY, iso);
  } catch {
    // ignore
  }
  return iso;
}

export function exportPortfolioSnapshotJson(): string {
  const data: Record<string, unknown> = {};
  for (const key of PORTFOLIO_STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        try {
          data[key] = JSON.parse(raw);
        } catch {
          data[key] = raw;
        }
      }
    } catch {
      // ignore
    }
  }

  const savedAt = markPortfolioSavedNow();
  const snapshot: PortfolioSnapshotFile = {
    app: 'Salwa Jihan Aulia Portfolio',
    version: 1,
    savedAt,
    data,
  };

  const json = JSON.stringify(snapshot, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const datePart = savedAt.slice(0, 10);
  const link = document.createElement('a');
  link.href = url;
  link.download = `portofolio-salwa-jihan-aulia-${datePart}.json`;
  link.click();
  URL.revokeObjectURL(url);

  return savedAt;
}

export async function importPortfolioSnapshotJson(file: File): Promise<boolean> {
  const content = await file.text();
  const parsed = JSON.parse(content) as Partial<PortfolioSnapshotFile>;

  if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
    return false;
  }

  const allowedSet = new Set<string>(PORTFOLIO_STORAGE_KEYS);
  let restoredAny = false;

  for (const [key, value] of Object.entries(parsed.data)) {
    if (!allowedSet.has(key)) continue;
    try {
      if (typeof value === 'string') {
        localStorage.setItem(key, value);
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
      restoredAny = true;
    } catch {
      // ignore storage quota error
    }
  }

  if (restoredAny) {
    markPortfolioSavedNow();
  }
  return restoredAny;
}

export function exportPortfolioHtmlDocument(t: TranslationBundle): string {
  const savedAt = markPortfolioSavedNow();
  const channels: EditableContactChannels = loadContactChannels();
  const skills = readJsonStorage<SkillItem[]>('salwa_skills_state_v2', t.skills.items);
  const projects = readJsonStorage<Project[]>('salwa_projects_state_v2', t.projects.items);
  const customExp = readJsonStorage<ExperienceItem[] | null>('salwa_custom_experience_v1', null);
  const experiences = customExp ? [...customExp, ...t.experience.items] : t.experience.items;
  const customAch = readJsonStorage<AchievementItem[] | null>('salwa_custom_achievements_v1', null);
  const achievements = customAch ? [...customAch, ...t.achievements.items] : t.achievements.items;

  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(personalInfo.name)} — Portofolio Akademik</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #F8F6EF;
      color: #252522;
      line-height: 1.65;
      margin: 0;
      padding: 32px 20px;
    }
    main {
      max-width: 840px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #E9E2D5;
      border-radius: 16px;
      padding: 40px;
    }
    h1 { font-size: 28px; margin: 0 0 6px; color: #252522; }
    h2 { font-size: 17px; margin: 28px 0 12px; padding-bottom: 6px; border-bottom: 1px solid #E9E2D5; color: #315B4D; }
    .meta { font-size: 13px; color: #5A5852; margin-bottom: 14px; }
    .tagline { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #315B4D; font-weight: 600; margin-bottom: 6px; }
    .item { margin-bottom: 14px; }
    .item-title { font-weight: 600; color: #252522; }
    .item-sub { font-size: 13px; color: #5A5852; }
    ul { margin: 6px 0 0 18px; padding: 0; font-size: 14px; }
    .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; font-size: 14px; }
    .footer-note { margin-top: 32px; padding-top: 14px; border-top: 1px solid #E9E2D5; font-size: 12px; color: #6E6B62; }
    @media print { body { background: #FFFFFF; padding: 0; } main { border: none; padding: 0; } }
  </style>
</head>
<body>
  <main>
    <div class="tagline">${escapeHtml(t.hero.tagline)}</div>
    <h1>${escapeHtml(personalInfo.name)}</h1>
    <div class="meta">${escapeHtml(t.hero.identityLine)} · ${escapeHtml(personalInfo.location)}</div>
    <p>${escapeHtml(t.hero.heroLead)}</p>

    <h2>${escapeHtml(t.about.title)}</h2>
    <p>${escapeHtml(t.about.intro)}</p>

    <h2>${escapeHtml(t.experience.eduColumnTitle)}</h2>
    ${t.experience.education
      .map(
        (edu) => `
      <div class="item">
        <div class="item-title">${escapeHtml(edu.institution)} — ${escapeHtml(edu.program)}</div>
        <div class="item-sub">${escapeHtml(edu.period)} · ${escapeHtml(edu.highlights)}</div>
      </div>`
      )
      .join('')}

    <h2>${escapeHtml(t.experience.expColumnTitle)}</h2>
    ${experiences
      .map(
        (exp) => `
      <div class="item">
        <div class="item-title">${escapeHtml(exp.title)} (${escapeHtml(exp.period)})</div>
        <div class="item-sub">${escapeHtml(exp.organization)}</div>
        <ul>${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      </div>`
      )
      .join('')}

    <h2>${escapeHtml(t.skills.title)}</h2>
    ${skills
      .map(
        (sk) => `
      <div class="item">
        <div class="item-title">${escapeHtml(sk.name)} [${escapeHtml(sk.type)}]</div>
        <div class="item-sub">${escapeHtml(sk.description)} (${escapeHtml(sk.evidence)})</div>
      </div>`
      )
      .join('')}

    <h2>${escapeHtml(t.projects.title)}</h2>
    ${projects
      .map(
        (pr) => `
      <div class="item">
        <div class="item-title">${escapeHtml(pr.title)} (${escapeHtml(pr.year)})</div>
        <div class="item-sub">${escapeHtml(pr.summary)} · Tools: ${escapeHtml(pr.tools.join(', '))}</div>
      </div>`
      )
      .join('')}

    <h2>${escapeHtml(t.achievements.title)}</h2>
    ${achievements
      .map(
        (ac) => `
      <div class="item">
        <div class="item-title">${escapeHtml(ac.title)} (${escapeHtml(ac.year)})</div>
        <div class="item-sub">${escapeHtml(ac.issuer)} — ${escapeHtml(ac.description)}</div>
      </div>`
      )
      .join('')}

    <h2>${escapeHtml(t.nav.contact)}</h2>
    <div class="contact-grid">
      <div><strong>Email:</strong> ${escapeHtml(channels.email)}</div>
      <div><strong>WhatsApp:</strong> ${escapeHtml(channels.phone)}</div>
      <div><strong>Instagram:</strong> ${escapeHtml(channels.instagram)}</div>
      ${channels.linkedin ? `<div><strong>LinkedIn:</strong> ${escapeHtml(channels.linkedin)}</div>` : ''}
    </div>

    <div class="footer-note">
      Disimpan pada ${escapeHtml(new Date(savedAt).toLocaleString('id-ID'))} · ${escapeHtml(personalInfo.name)}
    </div>
  </main>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `portofolio-salwa-jihan-aulia.html`;
  link.click();
  URL.revokeObjectURL(url);

  return savedAt;
}
