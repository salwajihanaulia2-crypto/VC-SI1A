import React, { useState, useEffect } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  FileText,
  Mail,
  Phone,
  MapPin,
  Instagram,
  GraduationCap,
  Briefcase,
  Award,
  Edit3,
  RotateCcw,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { CvData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { cvTranslations } from '../i18n/cvTranslations';

const CV_OVERRIDES_STORAGE_KEY = 'salwa_cv_custom_overrides_v1';

type CvOverrides = Partial<Pick<CvData, 'fullName' | 'headline' | 'phone' | 'summary'>>;

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { language, isRtl } = useLanguage();
  const cvT = cvTranslations[language];

  const [overrides, setOverrides] = useState<CvOverrides>(() => {
    try {
      const saved = localStorage.getItem(CV_OVERRIDES_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CvOverrides;
    } catch {
      // ignore
    }
    return {};
  });

  const cvData: CvData = {
    ...cvT.cvData,
    ...overrides,
  };

  const [activeTab, setActiveTab] = useState<'a4' | 'pdf'>('a4');
  const [templateMode, setTemplateMode] = useState<'modern' | 'ats'>('modern');
  const [isEditing, setIsEditing] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  useEffect(() => {
    try {
      if (Object.keys(overrides).length > 0) {
        localStorage.setItem(CV_OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
      } else {
        localStorage.removeItem(CV_OVERRIDES_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [overrides]);

  if (!isOpen) return null;

  const handlePrint = () => {
    setActiveTab('a4');
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const handleCopyText = () => {
    const lines: string[] = [
      cvData.fullName.toUpperCase(),
      cvData.headline,
      `${cvData.location} | ${cvData.email} | ${cvData.phone} | ${cvData.instagram}`,
      '',
      cvT.sectionProfile.toUpperCase(),
      cvData.summary,
      '',
      cvT.sectionEducation.toUpperCase(),
      ...cvData.education.map(
        (e) => `- ${e.institution} — ${e.program} (${e.period})\n  ${e.highlights}`
      ),
      '',
      cvT.sectionProjects.toUpperCase(),
      ...cvData.projects.map(
        (p) =>
          `- ${p.title} (${p.period}) — ${p.context}\n` +
          p.points.map((pt) => `  • ${pt}`).join('\n')
      ),
      '',
      cvT.sectionSkills.toUpperCase(),
      cvData.hardSkills.map((s) => `• ${s}`).join('\n'),
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleReset = () => {
    setOverrides({});
    try {
      localStorage.removeItem(CV_OVERRIDES_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/75 backdrop-blur-xs overflow-y-auto print:static print:p-0 print:bg-white print:block"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-slate-100 rounded-2xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden print:max-h-none print:shadow-none print:border-none print:rounded-none print:bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar (hidden on print) */}
        <div className="no-print px-5 py-3.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-950">Curriculum Vitae — {cvData.fullName}</h3>
              <p className="text-xs text-slate-500">{cvT.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between Interactive A4 and Original PDF */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('a4')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'a4' ? 'bg-white text-slate-950 shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                {cvT.tabA4}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('pdf')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'pdf' ? 'bg-white text-slate-950 shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                {cvT.tabPdf}
              </button>
            </div>

            {activeTab === 'a4' ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsEditing(!isEditing)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditing ? cvT.editClose : cvT.editOpen}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedText ? cvT.copied : cvT.copyText}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{cvT.printPdf}</span>
                </button>
              </>
            ) : (
              <a
                href={personalInfo.pdfPath}
                download="CV_Profesional_Salwa_Jihan_Aulia.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{cvT.downloadOriginal}</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label={cvT.closeAria}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-toolbar for Template Mode & Quick Edit */}
        {activeTab === 'a4' && (
          <div className="no-print px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">{cvT.cvStyleLabel}</span>
              <button
                type="button"
                onClick={() => setTemplateMode('modern')}
                className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap shrink-0 ${
                  templateMode === 'modern'
                    ? 'bg-slate-950 text-white'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cvT.styleModern}
              </button>
              <button
                type="button"
                onClick={() => setTemplateMode('ats')}
                className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap shrink-0 ${
                  templateMode === 'ats'
                    ? 'bg-slate-950 text-white'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cvT.styleAts}
              </button>
            </div>
            <span dir="ltr" className="font-mono text-slate-400">
              A4 Print-Ready
            </span>
          </div>
        )}

        {/* Quick Inline Editor */}
        {activeTab === 'a4' && isEditing && (
          <div className="no-print p-5 bg-white border-b border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-950">{cvT.quickEditTitle}</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{cvT.resetBtn}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={cvData.fullName}
                onChange={(e) => setOverrides({ ...overrides, fullName: e.target.value })}
                placeholder={cvT.fullNamePlaceholder}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
              />
              <input
                type="text"
                value={cvData.headline}
                onChange={(e) => setOverrides({ ...overrides, headline: e.target.value })}
                placeholder={cvT.headlinePlaceholder}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
              />
              <input
                type="text"
                value={cvData.phone}
                onChange={(e) => setOverrides({ ...overrides, phone: e.target.value })}
                placeholder={cvT.phonePlaceholder}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
              />
            </div>
            <textarea
              rows={2}
              value={cvData.summary}
              onChange={(e) => setOverrides({ ...overrides, summary: e.target.value })}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
            />
          </div>
        )}

        {/* Scrollable Viewer Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 print:p-0 print:overflow-visible">
          {activeTab === 'a4' ? (
            <div className="cv-print-sheet max-w-[820px] mx-auto bg-white border border-slate-200 shadow-md rounded-xl overflow-hidden">
              {templateMode === 'modern' ? (
                <div className="p-8 sm:p-10 space-y-6 text-slate-800">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-slate-200">
                    <div className="w-24 h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                      <img
                        src={personalInfo.avatarImage}
                        alt={cvData.fullName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[center_16%]"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div>
                        <div className="text-[11px] font-mono text-blue-700 font-semibold uppercase tracking-wider">
                          Curriculum Vitae
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950 tracking-tight">
                          {cvData.fullName}
                        </h2>
                        <p className="text-sm font-medium text-slate-600">{cvData.headline}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-600 pt-1">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span dir="ltr" className="font-mono">
                            {cvData.email}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span dir="ltr" className="font-mono">
                            {cvData.phone}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span>{cvData.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Instagram className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span dir="ltr">{cvData.instagram}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Body 2 Columns */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-8 space-y-6">
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1">
                          {cvT.sectionProfile}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                          {cvData.summary} {cvData.careerObjective}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>{cvT.sectionProjects}</span>
                        </h3>
                        <div className="space-y-3.5">
                          {cvData.projects.map((p) => (
                            <div key={p.id} className="space-y-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <div className="text-sm font-bold text-slate-950">{p.title}</div>
                                <span className="text-[11px] font-mono text-slate-500 tabular-nums shrink-0">
                                  {p.period}
                                </span>
                              </div>
                              <div className="text-xs text-blue-700 font-medium">{p.context}</div>
                              <ul
                                className={`list-disc ${
                                  isRtl ? 'pr-4' : 'pl-4'
                                } space-y-0.5 text-xs text-slate-700 leading-relaxed`}
                              >
                                {p.points.map((pt, idx) => (
                                  <li key={idx}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {cvData.extras.length > 0 && (
                        <div className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5" />
                            <span>{cvT.sectionAcademic}</span>
                          </h3>
                          {cvData.extras.map((ex) => (
                            <div key={ex.id} className="space-y-0.5">
                              <div className="flex items-baseline justify-between gap-2 text-xs font-bold text-slate-950">
                                <span>{ex.title}</span>
                                <span className="font-mono font-normal text-slate-500 shrink-0">{ex.period}</span>
                              </div>
                              <p className="text-xs text-slate-700 leading-relaxed">{ex.description}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div
                      className={`md:col-span-4 space-y-5 ${
                        isRtl
                          ? 'md:border-r md:border-slate-200 md:pr-6'
                          : 'md:border-l md:border-slate-200 md:pl-6'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>{cvT.sectionEducation}</span>
                        </h3>
                        <div className="space-y-2.5">
                          {cvData.education.map((edu) => (
                            <div key={edu.id} className="space-y-0.5">
                              <div className="text-xs font-bold text-slate-950">{edu.institution}</div>
                              <div className="text-[11px] font-medium text-blue-700">{edu.program}</div>
                              <div className="text-[11px] font-mono text-slate-500">{edu.period}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1">
                          {cvT.sectionSkills}
                        </h3>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {cvData.hardSkills.map((sk, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-blue-700 font-bold">›</span>
                              <span>{sk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1">
                          {cvT.sectionLanguages}
                        </h3>
                        {cvData.languages.map((lang, idx) => (
                          <div key={idx} className="text-xs">
                            <div className="font-semibold text-slate-950">{lang.name}</div>
                            <div className="text-[11px] text-slate-500">{lang.level}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 sm:p-10 space-y-5 text-slate-900">
                  <div className="text-center border-b-2 border-slate-950 pb-4 space-y-1">
                    <h2 className="text-2xl font-bold uppercase tracking-tight">{cvData.fullName}</h2>
                    <div className="text-sm font-medium text-slate-700">{cvData.headline}</div>
                    <div className="text-xs text-slate-600 flex flex-wrap justify-center gap-x-3 gap-y-1">
                      <span>{cvData.location}</span>
                      <span>|</span>
                      <span dir="ltr" className="font-mono">
                        {cvData.phone}
                      </span>
                      <span>|</span>
                      <span dir="ltr" className="font-mono">
                        {cvData.email}
                      </span>
                      <span>|</span>
                      <span dir="ltr">{cvData.instagram}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1">
                      {cvT.sectionProfile}
                    </h3>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      {cvData.summary} {cvData.careerObjective}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1">
                      {cvT.sectionEducation}
                    </h3>
                    {cvData.education.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-baseline text-xs gap-2">
                        <span>
                          <strong>{edu.institution}</strong> — {edu.program}
                        </span>
                        <span className="font-mono text-slate-600 shrink-0">{edu.period}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1">
                      {cvT.sectionProjects}
                    </h3>
                    {cvData.projects.map((p) => (
                      <div key={p.id} className="space-y-1">
                        <div className="flex justify-between items-baseline text-xs font-bold gap-2">
                          <span>
                            {p.title} ({p.context})
                          </span>
                          <span className="font-mono font-normal text-slate-600 shrink-0">{p.period}</span>
                        </div>
                        <ul className={`list-disc ${isRtl ? 'pr-5' : 'pl-5'} text-xs text-slate-800 space-y-0.5`}>
                          {p.points.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1">
                      {cvT.sectionSkillsLang}
                    </h3>
                    <div className="text-xs text-slate-800 space-y-1">
                      <div>
                        <strong>{cvT.hardSkillsLabel}</strong> {cvData.hardSkills.join('; ')}.
                      </div>
                      <div>
                        <strong>{cvT.softSkillsLabel}</strong> {cvData.softSkills.join(', ')}.
                      </div>
                      <div>
                        <strong>{cvT.languagesLabel}</strong>{' '}
                        {cvData.languages.map((l) => `${l.name} (${l.level})`).join('; ')}.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="max-w-[210mm] mx-auto bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden p-3 sm:p-5 flex justify-center">
              <img
                src="/assets/certificates/cv-asli-1.jpg"
                alt={cvT.originalAlt}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
