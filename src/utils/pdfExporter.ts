import { jsPDF } from 'jspdf';
import { personalInfo } from '../data/portfolioData';
import { SupportedLanguage, TranslationBundle } from '../i18n/translations';
import { AchievementItem, ExperienceItem, Project, SkillItem } from '../types';
import { EditableContactChannels, loadContactChannels } from './contactStorage';
import { markPortfolioSavedNow } from './portfolioBackup';

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function mergeCustomAndDefault<T extends { id: string }>(
  customItems: T[] | null,
  defaultItems: T[]
): T[] {
  if (!customItems || customItems.length === 0) return defaultItems;
  const seen = new Set(customItems.map((i) => i.id));
  return [...customItems, ...defaultItems.filter((d) => !seen.has(d.id))];
}

function containsNonLatinScript(text: string): boolean {
  return /[\u3040-\u30ff\u3400-\u9faf\u0600-\u06ff\uac00-\ud7af]/.test(text);
}

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const res = await fetch(src);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

async function loadImageElement(src: string): Promise<HTMLImageElement | null> {
  return await new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

interface PdfExportPayload {
  t: TranslationBundle;
  language: SupportedLanguage;
  channels: EditableContactChannels;
  skills: SkillItem[];
  projects: Project[];
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
  savedAt: string;
}

function generateVectorLatinPdf(
  payload: PdfExportPayload,
  avatarDataUrl: string | null
): jsPDF {
  const { t, channels, skills, projects, experiences, achievements, savedAt } = payload;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const drawFooter = (pageNum: number, totalPages: number) => {
    doc.setDrawColor(233, 226, 213);
    doc.setLineWidth(0.35);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(110, 107, 98);
    doc.text(
      `${personalInfo.name} — ${t.hero.identityLine}`,
      margin,
      pageHeight - 8
    );
    doc.text(
      `${pageNum} / ${totalPages}`,
      pageWidth - margin,
      pageHeight - 8,
      { align: 'right' }
    );
  };

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 19) {
      doc.addPage();
      y = 18;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(16);
    y += 4;
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(49, 91, 77); // Forest Green #315B4D
    doc.text(title, margin, y);
    y += 2.2;
    doc.setDrawColor(198, 164, 92); // Gold #C6A45C
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + 28, y);
    doc.setDrawColor(233, 226, 213);
    doc.setLineWidth(0.25);
    doc.line(margin + 28, y, pageWidth - margin, y);
    y += 6;
  };

  const writeWrapped = (
    text: string,
    x: number,
    maxW: number,
    fontSize = 9.5,
    color: [number, number, number] = [56, 55, 51],
    fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
    lineHeight = 4.4
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxW) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  // Top Warm Ivory Header Banner
  doc.setFillColor(248, 246, 239); // Warm Ivory #F8F6EF
  doc.rect(0, 0, pageWidth, 58, 'F');
  doc.setFillColor(49, 91, 77); // Top Forest Green accent bar
  doc.rect(0, 0, pageWidth, 3.2, 'F');
  doc.setDrawColor(233, 226, 213);
  doc.setLineWidth(0.4);
  doc.line(0, 58, pageWidth, 58);

  const headerTextWidth = avatarDataUrl ? contentWidth - 36 : contentWidth;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(49, 91, 77);
  doc.text(t.hero.tagline.toUpperCase(), margin, 12.5);

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(37, 37, 34);
  doc.text(personalInfo.name, margin, 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(90, 88, 82);
  const idLines = doc.splitTextToSize(t.hero.identityLine, headerTextWidth) as string[];
  doc.text(idLines, margin, 28);

  doc.setFontSize(8.5);
  doc.setTextColor(49, 91, 77);
  const contactTop = [
    channels.email,
    channels.phone,
    channels.instagram,
    personalInfo.location,
  ]
    .filter(Boolean)
    .join('  ·  ');
  const contactTopLines = doc.splitTextToSize(contactTop, headerTextWidth) as string[];
  doc.text(contactTopLines, margin, 38);

  if (channels.linkedin) {
    doc.setFontSize(8.2);
    doc.setTextColor(90, 88, 82);
    doc.text(`LinkedIn: ${channels.linkedin}`, margin, 49);
  }

  if (avatarDataUrl) {
    const imgSize = 31;
    const imgX = pageWidth - margin - imgSize;
    const imgY = 12;
    doc.setDrawColor(198, 164, 92);
    doc.setLineWidth(0.6);
    doc.roundedRect(imgX - 0.8, imgY - 0.8, imgSize + 1.6, imgSize + 6.6, 2, 2, 'S');
    try {
      doc.addImage(avatarDataUrl, 'JPEG', imgX, imgY, imgSize, imgSize + 5);
    } catch {
      // ignore invalid image format
    }
  }

  y = 67;

  // Profile / Summary
  drawSectionHeading(t.about.title);
  writeWrapped(t.hero.heroLead, margin, contentWidth, 9.5, [37, 37, 34], 'normal', 4.6);
  y += 1.5;
  writeWrapped(`${t.about.visionTitle}: ${t.about.visionBody}`, margin, contentWidth, 9, [78, 76, 70], 'italic', 4.3);

  // Education
  drawSectionHeading(t.experience.eduColumnTitle);
  for (const edu of t.experience.education) {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(37, 37, 34);
    doc.text(edu.institution, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(49, 91, 77);
    doc.text(edu.period, pageWidth - margin, y, { align: 'right' });
    y += 4.3;

    writeWrapped(edu.program, margin, contentWidth, 9, [70, 68, 63], 'bold', 4.1);
    writeWrapped(edu.highlights, margin, contentWidth, 8.8, [90, 88, 82], 'normal', 4.1);
    y += 2.2;
  }

  // Experience & Organizational Track Record
  drawSectionHeading(t.experience.expColumnTitle);
  for (const exp of experiences) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(37, 37, 34);
    const titleLines = doc.splitTextToSize(exp.title, contentWidth - 40) as string[];
    doc.text(titleLines, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(49, 91, 77);
    doc.text(exp.period, pageWidth - margin, y, { align: 'right' });
    y += titleLines.length * 4.3;

    writeWrapped(exp.organization, margin, contentWidth, 8.8, [90, 88, 82], 'italic', 4);
    for (const hl of exp.highlights) {
      writeWrapped(`• ${hl}`, margin + 3, contentWidth - 3, 8.7, [56, 55, 51], 'normal', 4.1);
    }
    y += 2;
  }

  // Skills Matrix (Grouped cleanly by Technical, Accounting, Soft)
  drawSectionHeading(t.skills.title);
  const categories: Array<{ key: SkillItem['type']; label: string }> = [
    { key: 'Technical', label: t.skills.typeLabels.Technical },
    { key: 'Accounting', label: t.skills.typeLabels.Accounting },
    { key: 'Soft', label: t.skills.typeLabels.Soft },
  ];
  for (const cat of categories) {
    const list = skills.filter((s) => s.type === cat.key);
    if (list.length === 0) continue;
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(49, 91, 77);
    doc.text(cat.label, margin, y);
    y += 4.5;
    for (const sk of list) {
      writeWrapped(
        `• ${sk.name} — ${sk.description} (${sk.evidence})`,
        margin + 3,
        contentWidth - 3,
        8.7,
        [45, 44, 40],
        'normal',
        4.1
      );
    }
    y += 1.5;
  }

  // Projects
  drawSectionHeading(t.projects.title);
  for (const pr of projects) {
    ensureSpace(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(37, 37, 34);
    const prTitleLines = doc.splitTextToSize(pr.title, contentWidth - 38) as string[];
    doc.text(prTitleLines, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(49, 91, 77);
    doc.text(pr.year, pageWidth - margin, y, { align: 'right' });
    y += prTitleLines.length * 4.3;

    writeWrapped(
      `${t.projects.categoryLabels[pr.category]} · ${pr.role}`,
      margin,
      contentWidth,
      8.5,
      [90, 88, 82],
      'italic',
      4
    );
    writeWrapped(pr.summary, margin, contentWidth, 8.8, [56, 55, 51], 'normal', 4.1);
    writeWrapped(
      `${t.projects.toolsLabel}: ${pr.tools.join(', ')}`,
      margin,
      contentWidth,
      8.3,
      [49, 91, 77],
      'normal',
      4
    );
    y += 2.4;
  }

  // Certificates & Achievements
  drawSectionHeading(t.achievements.title);
  for (const ac of achievements) {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(37, 37, 34);
    const acLines = doc.splitTextToSize(ac.title, contentWidth - 38) as string[];
    doc.text(acLines, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(49, 91, 77);
    doc.text(ac.year, pageWidth - margin, y, { align: 'right' });
    y += acLines.length * 4.2;

    const meta = ac.credentialNumber ? `${ac.issuer} · ${ac.credentialNumber}` : ac.issuer;
    writeWrapped(meta, margin, contentWidth, 8.5, [90, 88, 82], 'italic', 4);
    writeWrapped(ac.description, margin, contentWidth, 8.6, [56, 55, 51], 'normal', 4);
    y += 1.8;
  }

  // Export timestamp note
  ensureSpace(12);
  y += 3;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(120, 117, 109);
  doc.text(
    `CV & Portofolio Resmi · ${personalInfo.name} · ${new Date(savedAt).toLocaleDateString()}`,
    margin,
    y
  );

  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    drawFooter(p, totalPages);
  }

  return doc;
}

/**
 * High-DPI Canvas-to-PDF renderer for CJK / Japanese / non-Latin scripts where built-in jsPDF fonts lack glyphs.
 */
async function generateCanvasMultilingualPdf(
  payload: PdfExportPayload,
  avatarImg: HTMLImageElement | null
): Promise<jsPDF> {
  const { t, channels, skills, projects, experiences, achievements, savedAt } = payload;
  const W = 1240;
  const H = 1754;
  const M = 84;
  const CW = W - M * 2;
  const pages: HTMLCanvasElement[] = [];

  const createPage = (): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    pages.push(canvas);
    return { canvas, ctx };
  };

  let { ctx } = createPage();
  let y = 0;

  const ensureSpace = (neededPx: number) => {
    if (y + neededPx > H - 96) {
      ({ ctx } = createPage());
      y = 90;
    }
  };

  const wrapLines = (text: string, maxWidth: number, font: string): string[] => {
    ctx.font = font;
    const result: string[] = [];
    const tokens = text.includes(' ') ? text.split(' ') : Array.from(text);
    const joiner = text.includes(' ') ? ' ' : '';
    let current = '';
    for (const token of tokens) {
      const test = current ? `${current}${joiner}${token}` : token;
      if (ctx.measureText(test).width > maxWidth && current) {
        result.push(current);
        current = token;
      } else {
        current = test;
      }
    }
    if (current) result.push(current);
    return result;
  };

  const drawSection = (title: string) => {
    ensureSpace(90);
    y += 18;
    ctx.font = '700 28px Georgia, "Noto Serif JP", "Noto Serif SC", serif';
    ctx.fillStyle = '#315B4D';
    ctx.fillText(title, M, y);
    y += 14;
    ctx.fillStyle = '#C6A45C';
    ctx.fillRect(M, y, 150, 3);
    ctx.fillStyle = '#E9E2D5';
    ctx.fillRect(M + 150, y + 1, CW - 150, 1.5);
    y += 32;
  };

  const drawPara = (
    text: string,
    x: number,
    maxW: number,
    font = '400 21px "Plus Jakarta Sans", sans-serif',
    color = '#383733',
    lineH = 31
  ) => {
    const lines = wrapLines(text, maxW, font);
    ctx.font = font;
    ctx.fillStyle = color;
    for (const line of lines) {
      ensureSpace(lineH + 8);
      ctx.fillText(line, x, y);
      y += lineH;
    }
  };

  // Masthead
  ctx.fillStyle = '#F8F6EF';
  ctx.fillRect(0, 0, W, 315);
  ctx.fillStyle = '#315B4D';
  ctx.fillRect(0, 0, W, 16);
  ctx.fillStyle = '#E9E2D5';
  ctx.fillRect(0, 315, W, 2);

  const headTextW = avatarImg ? CW - 215 : CW;

  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#315B4D';
  ctx.fillText(t.hero.tagline.toUpperCase(), M, 68);

  ctx.font = '700 48px Georgia, serif';
  ctx.fillStyle = '#252522';
  ctx.fillText(personalInfo.name, M, 128);

  y = 166;
  drawPara(
    t.hero.identityLine,
    M,
    headTextW,
    '500 21px "Plus Jakarta Sans", sans-serif',
    '#5A5852',
    29
  );
  y += 6;
  drawPara(
    `${channels.email} · ${channels.phone} · ${channels.instagram}`,
    M,
    headTextW,
    '500 19px "Plus Jakarta Sans", sans-serif',
    '#315B4D',
    26
  );

  if (avatarImg) {
    const boxW = 175;
    const boxH = 212;
    const ax = W - M - boxW;
    const ay = 54;
    ctx.strokeStyle = '#C6A45C';
    ctx.lineWidth = 3;
    ctx.strokeRect(ax - 4, ay - 4, boxW + 8, boxH + 8);
    const ratio = Math.max(boxW / avatarImg.width, boxH / avatarImg.height);
    const dw = avatarImg.width * ratio;
    const dh = avatarImg.height * ratio;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ax, ay, boxW, boxH);
    ctx.clip();
    ctx.drawImage(avatarImg, ax + (boxW - dw) / 2, ay, dw, dh);
    ctx.restore();
  }

  y = 356;

  drawSection(t.about.title);
  drawPara(t.hero.heroLead, M, CW, '400 21px "Plus Jakarta Sans", sans-serif', '#252522', 31);

  drawSection(t.experience.eduColumnTitle);
  for (const edu of t.experience.education) {
    ensureSpace(95);
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#252522';
    ctx.fillText(`${edu.institution} (${edu.period})`, M, y);
    y += 30;
    drawPara(edu.program, M, CW, '600 20px "Plus Jakarta Sans", sans-serif', '#315B4D', 28);
    drawPara(edu.highlights, M, CW, '400 19px "Plus Jakarta Sans", sans-serif', '#5A5852', 27);
    y += 10;
  }

  drawSection(t.experience.expColumnTitle);
  for (const exp of experiences) {
    ensureSpace(100);
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#252522';
    ctx.fillText(`${exp.title} (${exp.period})`, M, y);
    y += 28;
    drawPara(exp.organization, M, CW, '500 19px "Plus Jakarta Sans", sans-serif', '#5A5852', 26);
    for (const hl of exp.highlights) {
      drawPara(`• ${hl}`, M + 16, CW - 16, '400 19px "Plus Jakarta Sans", sans-serif', '#383733', 27);
    }
    y += 10;
  }

  drawSection(t.skills.title);
  for (const sk of skills) {
    drawPara(
      `• ${sk.name} [${t.skills.typeLabels[sk.type]}] — ${sk.description}`,
      M,
      CW,
      '400 19px "Plus Jakarta Sans", sans-serif',
      '#252522',
      27
    );
  }

  drawSection(t.projects.title);
  for (const pr of projects) {
    ensureSpace(95);
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#252522';
    ctx.fillText(`${pr.title} (${pr.year})`, M, y);
    y += 29;
    drawPara(pr.summary, M, CW, '400 19px "Plus Jakarta Sans", sans-serif', '#383733', 27);
    drawPara(`${t.projects.toolsLabel}: ${pr.tools.join(', ')}`, M, CW, '500 18px "Plus Jakarta Sans", sans-serif', '#315B4D', 26);
    y += 10;
  }

  drawSection(t.achievements.title);
  for (const ac of achievements) {
    ensureSpace(90);
    ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#252522';
    ctx.fillText(`${ac.title} (${ac.year})`, M, y);
    y += 28;
    drawPara(`${ac.issuer} — ${ac.description}`, M, CW, '400 19px "Plus Jakarta Sans", sans-serif', '#5A5852', 27);
    y += 8;
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  pages.forEach((canvas, idx) => {
    const c = canvas.getContext('2d')!;
    c.fillStyle = '#E9E2D5';
    c.fillRect(M, H - 72, CW, 1.5);
    c.font = '400 17px "Plus Jakarta Sans", sans-serif';
    c.fillStyle = '#6E6B62';
    c.fillText(`${personalInfo.name} · ${new Date(savedAt).toLocaleDateString()}`, M, H - 44);
    c.fillText(`${idx + 1} / ${pages.length}`, W - M - 48, H - 44);

    if (idx > 0) doc.addPage();
    doc.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297);
  });

  return doc;
}

export async function exportPortfolioPdf(
  t: TranslationBundle,
  language: SupportedLanguage
): Promise<string> {
  const savedAt = markPortfolioSavedNow();
  const channels = loadContactChannels();
  const skills = readJsonStorage<SkillItem[]>('salwa_skills_state_v2', t.skills.items);
  const projects = readJsonStorage<Project[]>('salwa_projects_state_v2', t.projects.items);
  const customExp = readJsonStorage<ExperienceItem[] | null>('salwa_custom_experience_v1', null);
  const experiences = mergeCustomAndDefault(customExp, t.experience.items);
  const customAch = readJsonStorage<AchievementItem[] | null>('salwa_custom_achievements_v1', null);
  const achievements = mergeCustomAndDefault(customAch, t.achievements.items);

  const payload: PdfExportPayload = {
    t,
    language,
    channels,
    skills,
    projects,
    experiences,
    achievements,
    savedAt,
  };

  const sampleText = `${t.hero.headlineAccent} ${t.about.title} ${skills.map((s) => s.name).join(' ')}`;
  const useCanvasRenderer =
    language === 'zh' || language === 'ja' || containsNonLatinScript(sampleText);

  let doc: jsPDF;
  if (useCanvasRenderer) {
    const avatarImg = await loadImageElement(personalInfo.avatarImage);
    doc = await generateCanvasMultilingualPdf(payload, avatarImg);
  } else {
    const avatarDataUrl = await loadImageAsDataUrl(personalInfo.avatarImage);
    doc = generateVectorLatinPdf(payload, avatarDataUrl);
  }

  doc.save('CV-Portofolio-Salwa-Jihan-Aulia.pdf');
  return savedAt;
}
