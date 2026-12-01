import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Linkedin, Copy, Check, MessageSquare, ExternalLink, Edit3 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

const LINKEDIN_STORAGE_KEY = 'salwa_linkedin_url_v1';

export const ContactSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [messageTopic, setMessageTopic] = useState(t.contact.topics[0]);
  const [messageText, setMessageText] = useState(t.contact.defaultMessage);

  // Sync default topic/message when switching languages unless user already typed custom text
  useEffect(() => {
    setMessageTopic(t.contact.topics[0]);
    setMessageText(t.contact.defaultMessage);
  }, [language, t]);

  const [linkedinUrl, setLinkedinUrl] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LINKEDIN_STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // ignore
    }
    return '';
  });
  const [isEditingLinkedin, setIsEditingLinkedin] = useState(false);
  const [linkedinInput, setLinkedinInput] = useState(linkedinUrl);

  useEffect(() => {
    try {
      if (linkedinUrl) {
        localStorage.setItem(LINKEDIN_STORAGE_KEY, linkedinUrl);
      } else {
        localStorage.removeItem(LINKEDIN_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [linkedinUrl]);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSaveLinkedin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = linkedinInput.trim();
    if (cleaned && !cleaned.startsWith('http')) {
      setLinkedinUrl(`https://${cleaned}`);
    } else {
      setLinkedinUrl(cleaned);
    }
    setIsEditingLinkedin(false);
  };

  const whatsappHref = `https://wa.me/${personalInfo.contact.phoneClean}?text=${encodeURIComponent(
    `Salwa Jihan Aulia\n${t.contact.nameLabel}: ${senderName || '-'}${senderOrg ? ` (${senderOrg})` : ''}\n${t.contact.topicLabel}: ${messageTopic}\n\n${messageText}`
  )}`;

  const mailtoHref = `mailto:${personalInfo.contact.email}?subject=${encodeURIComponent(
    `[Portfolio] ${messageTopic} - ${senderName || 'Inquiry'}`
  )}&body=${encodeURIComponent(
    `${t.contact.nameLabel}: ${senderName || '-'}\n${t.contact.orgLabel}: ${senderOrg || '-'}\n\n${messageText}`
  )}`;

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-700 font-medium">
              {t.contact.kicker}
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.contact.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* 4 Contact Channels */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {/* Email */}
              <div className="p-5 bg-[#FAFAF9] rounded-2xl border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-700 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">{t.contact.emailLabel}</div>
                      <div className="text-sm font-semibold text-slate-950 font-mono truncate" dir="ltr">
                        {personalInfo.contact.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(personalInfo.contact.email, 'email')}
                    className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>{t.contact.sendEmailDirect}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* WhatsApp */}
              <div className="p-5 bg-[#FAFAF9] rounded-2xl border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-emerald-700 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">{t.contact.waLabel}</div>
                      <div className="text-sm font-semibold text-slate-950 font-mono truncate" dir="ltr">
                        {personalInfo.contact.phone}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(personalInfo.contact.phone, 'phone')}
                    className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <a
                  href={`https://wa.me/${personalInfo.contact.phoneClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  <span>{t.contact.contactViaWa}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Instagram */}
              <div className="p-5 bg-[#FAFAF9] rounded-2xl border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-800 shrink-0">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">{t.contact.igLabel}</div>
                      <div className="text-sm font-semibold text-slate-950 truncate" dir="ltr">
                        {personalInfo.contact.instagram}
                      </div>
                    </div>
                  </div>
                  <a
                    href={personalInfo.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <a
                  href={personalInfo.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950"
                >
                  <span>{t.contact.visitIg}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* LinkedIn */}
              <div className="p-5 bg-[#FAFAF9] rounded-2xl border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-700 shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">{t.contact.linkedinLabel}</div>
                      <div className="text-sm font-semibold text-slate-950 truncate" dir="ltr">
                        {linkedinUrl
                          ? linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')
                          : t.contact.addLinkedinPlaceholder}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLinkedinInput(linkedinUrl);
                      setIsEditingLinkedin(!isEditingLinkedin);
                    }}
                    className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors shrink-0"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>

                {isEditingLinkedin ? (
                  <form onSubmit={handleSaveLinkedin} className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={linkedinInput}
                      onChange={(e) => setLinkedinInput(e.target.value)}
                      placeholder="https://linkedin.com/in/username"
                      className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:border-blue-700"
                      dir="ltr"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-950 rounded-lg hover:bg-blue-700"
                    >
                      {t.contact.saveLinkedin}
                    </button>
                  </form>
                ) : linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <span>{t.contact.openLinkedin}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsEditingLinkedin(true)}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-4"
                  >
                    {t.contact.addLinkedinBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Message Composer */}
            <div className="lg:col-span-7 bg-[#FAFAF9] rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-200 pb-4 space-y-1">
                <div className="text-xs font-mono text-blue-700">{t.contact.composerKicker}</div>
                <h3 className="text-xl font-bold text-slate-950">{t.contact.composerTitle}</h3>
                <p className="text-xs text-slate-500">{t.contact.composerDesc}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-hidden focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.contact.orgLabel}
                    </label>
                    <input
                      type="text"
                      value={senderOrg}
                      onChange={(e) => setSenderOrg(e.target.value)}
                      placeholder={t.contact.orgPlaceholder}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-hidden focus:border-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.contact.topicLabel}
                  </label>
                  <select
                    value={messageTopic}
                    onChange={(e) => setMessageTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-hidden focus:border-blue-700"
                  >
                    {t.contact.topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-hidden focus:border-blue-700 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.contact.sendWaBtn}</span>
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4 text-blue-700" />
                    <span>{t.contact.sendEmailBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
