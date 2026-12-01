import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Copy,
  Check,
  MessageSquare,
  ExternalLink,
  Edit3,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  defaultContactChannels,
  EditableContactChannels,
  loadContactChannels,
  normalizeInstagramUrl,
  normalizeLinkedinUrl,
  normalizePhoneClean,
  resetContactChannels,
  saveContactChannels,
} from '../utils/contactStorage';

type ChannelKey = keyof EditableContactChannels;

export const ContactSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [channels, setChannels] = useState<EditableContactChannels>(() => loadContactChannels());
  const [editingChannel, setEditingChannel] = useState<ChannelKey | null>(null);
  const [channelInput, setChannelInput] = useState('');

  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [messageTopic, setMessageTopic] = useState(t.contact.topics[0]);
  const [messageText, setMessageText] = useState(t.contact.defaultMessage);

  const [validationError, setValidationError] = useState<{
    field: 'name' | 'message';
    message: string;
  } | null>(null);
  const [validationSuccess, setValidationSuccess] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMessageTopic(t.contact.topics[0]);
    setMessageText(t.contact.defaultMessage);
    setValidationError(null);
    setValidationSuccess(false);
  }, [language, t]);

  const isCustomized =
    channels.email !== defaultContactChannels.email ||
    channels.phone !== defaultContactChannels.phone ||
    channels.instagram !== defaultContactChannels.instagram ||
    channels.linkedin !== defaultContactChannels.linkedin;

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const startEditChannel = (key: ChannelKey) => {
    if (editingChannel === key) {
      setEditingChannel(null);
      return;
    }
    setEditingChannel(key);
    setChannelInput(channels[key]);
  };

  const handleSaveChannel = (e: React.FormEvent, key: ChannelKey) => {
    e.preventDefault();
    const raw = channelInput.trim();
    const updated: EditableContactChannels = {
      ...channels,
      [key]:
        key === 'linkedin'
          ? normalizeLinkedinUrl(raw)
          : raw || defaultContactChannels[key],
    };
    setChannels(updated);
    saveContactChannels(updated);
    setEditingChannel(null);
  };

  const handleResetAllChannels = () => {
    const defaults = resetContactChannels();
    setChannels(defaults);
    setEditingChannel(null);
  };

  const validateComposer = (): boolean => {
    if (senderName.trim().length < 2) {
      setValidationSuccess(false);
      setValidationError({ field: 'name', message: t.contact.validationNameRequired });
      nameInputRef.current?.focus();
      return false;
    }
    if (messageText.trim().length === 0) {
      setValidationSuccess(false);
      setValidationError({ field: 'message', message: t.contact.validationMsgRequired });
      messageInputRef.current?.focus();
      return false;
    }
    if (messageText.trim().length < 10) {
      setValidationSuccess(false);
      setValidationError({ field: 'message', message: t.contact.validationMsgTooShort });
      messageInputRef.current?.focus();
      return false;
    }
    setValidationError(null);
    setValidationSuccess(true);
    return true;
  };

  const handleDispatchClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateComposer()) {
      e.preventDefault();
    }
  };

  const handleResetComposer = () => {
    setSenderName('');
    setSenderOrg('');
    setMessageTopic(t.contact.topics[0]);
    setMessageText(t.contact.defaultMessage);
    setValidationError(null);
    setValidationSuccess(false);
  };

  const phoneClean = normalizePhoneClean(channels.phone);
  const instagramUrl = normalizeInstagramUrl(channels.instagram);

  const whatsappHref = `https://wa.me/${phoneClean}?text=${encodeURIComponent(
    `Salwa Jihan Aulia\n${t.contact.nameLabel}: ${senderName || '-'}${
      senderOrg ? ` (${senderOrg})` : ''
    }\n${t.contact.topicLabel}: ${messageTopic}\n\n${messageText}`
  )}`;

  const mailtoHref = `mailto:${channels.email}?subject=${encodeURIComponent(
    `[Portfolio] ${messageTopic} - ${senderName || 'Inquiry'}`
  )}&body=${encodeURIComponent(
    `${t.contact.nameLabel}: ${senderName || '-'}\n${t.contact.orgLabel}: ${
      senderOrg || '-'
    }\n\n${messageText}`
  )}`;

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-white dark:bg-[#1B1E1B] border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                {t.contact.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.contact.title}
              </h2>
              <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            {isCustomized && (
              <button
                type="button"
                onClick={handleResetAllChannels}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] bg-[#F8F6EF] dark:bg-[#222622] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg self-start md:self-auto shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.contact.resetChannelsLabel}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* 4 Editable Contact Channels */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {/* Email */}
              <div className="p-5 bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.contact.emailLabel}
                      </div>
                      <div
                        className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] font-mono truncate"
                        dir="ltr"
                      >
                        {channels.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(channels.email, 'email')}
                      className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#252522] dark:hover:text-[#F8F6EF] rounded-lg transition-colors"
                      aria-label="Copy Email"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditChannel('email')}
                      className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] rounded-lg transition-colors"
                      aria-label={t.contact.editChannelLabel}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {editingChannel === 'email' ? (
                  <form onSubmit={(e) => handleSaveChannel(e, 'email')} className="flex gap-2 pt-1">
                    <input
                      type="email"
                      value={channelInput}
                      onChange={(e) => setChannelInput(e.target.value)}
                      placeholder="nama@email.com"
                      className="flex-1 px-2.5 py-1.5 text-xs bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      dir="ltr"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] rounded-lg"
                    >
                      {t.contact.saveChannelLabel}
                    </button>
                  </form>
                ) : (
                  <a
                    href={`mailto:${channels.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4"
                  >
                    <span>{t.contact.sendEmailDirect}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* WhatsApp */}
              <div className="p-5 bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.contact.waLabel}
                      </div>
                      <div
                        className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] font-mono tabular-nums truncate"
                        dir="ltr"
                      >
                        {channels.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(channels.phone, 'phone')}
                      className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#252522] dark:hover:text-[#F8F6EF] rounded-lg transition-colors"
                      aria-label="Copy Phone"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditChannel('phone')}
                      className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] rounded-lg transition-colors"
                      aria-label={t.contact.editChannelLabel}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {editingChannel === 'phone' ? (
                  <form onSubmit={(e) => handleSaveChannel(e, 'phone')} className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={channelInput}
                      onChange={(e) => setChannelInput(e.target.value)}
                      placeholder="+62 8xx-xxxx-xxxx"
                      className="flex-1 px-2.5 py-1.5 text-xs bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      dir="ltr"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] rounded-lg"
                    >
                      {t.contact.saveChannelLabel}
                    </button>
                  </form>
                ) : (
                  <a
                    href={`https://wa.me/${phoneClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4"
                  >
                    <span>{t.contact.contactViaWa}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Instagram */}
              <div className="p-5 bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#5B5242] dark:text-[#D9CEBC] shrink-0">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.contact.igLabel}
                      </div>
                      <div
                        className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] truncate"
                        dir="ltr"
                      >
                        {channels.instagram}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditChannel('instagram')}
                      className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] rounded-lg transition-colors"
                      aria-label={t.contact.editChannelLabel}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#252522] dark:hover:text-[#F8F6EF] rounded-lg transition-colors"
                      aria-label="Instagram"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {editingChannel === 'instagram' ? (
                  <form onSubmit={(e) => handleSaveChannel(e, 'instagram')} className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={channelInput}
                      onChange={(e) => setChannelInput(e.target.value)}
                      placeholder="@username"
                      className="flex-1 px-2.5 py-1.5 text-xs bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      dir="ltr"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] rounded-lg"
                    >
                      {t.contact.saveChannelLabel}
                    </button>
                  </form>
                ) : (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4"
                  >
                    <span>{t.contact.visitIg}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* LinkedIn */}
              <div className="p-5 bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-center text-[#315B4D] dark:text-[#A9BBAA] shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                        {t.contact.linkedinLabel}
                      </div>
                      <div
                        className="text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] truncate"
                        dir="ltr"
                      >
                        {channels.linkedin
                          ? channels.linkedin.replace(/^https?:\/\/(www\.)?/, '')
                          : t.contact.addLinkedinPlaceholder}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => startEditChannel('linkedin')}
                    className="p-2 text-[#6E6B62] dark:text-[#8E938B] hover:text-[#315B4D] dark:hover:text-[#A9BBAA] rounded-lg transition-colors shrink-0"
                    aria-label={t.contact.editChannelLabel}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>

                {editingChannel === 'linkedin' ? (
                  <form onSubmit={(e) => handleSaveChannel(e, 'linkedin')} className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={channelInput}
                      onChange={(e) => setChannelInput(e.target.value)}
                      placeholder="https://linkedin.com/in/username"
                      className="flex-1 px-2.5 py-1.5 text-xs bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                      dir="ltr"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] rounded-lg"
                    >
                      {t.contact.saveLinkedin}
                    </button>
                  </form>
                ) : channels.linkedin ? (
                  <a
                    href={channels.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4"
                  >
                    <span>{t.contact.openLinkedin}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => startEditChannel('linkedin')}
                    className="text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4"
                  >
                    {t.contact.addLinkedinBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Validated Interactive Message Composer */}
            <div className="lg:col-span-7 bg-[#F8F6EF] dark:bg-[#222622] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 sm:p-8 space-y-6">
              <div className="border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA]">
                    {t.contact.composerKicker}
                  </div>
                  <h3 className="text-xl font-bold text-[#252522] dark:text-[#F8F6EF]">
                    {t.contact.composerTitle}
                  </h3>
                  <p className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                    {t.contact.composerDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetComposer}
                  className="inline-flex items-center gap-1 text-xs text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF] shrink-0"
                  title={t.contact.resetMessageBtn}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.contact.resetMessageBtn}</span>
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5"
                    >
                      {t.contact.nameLabel} <span className="text-[#315B4D] dark:text-[#A9BBAA]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      ref={nameInputRef}
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (validationError?.field === 'name') setValidationError(null);
                      }}
                      aria-invalid={validationError?.field === 'name'}
                      placeholder={t.contact.namePlaceholder}
                      className={`w-full px-3.5 py-2.5 bg-white dark:bg-[#141614] border rounded-lg text-[#252522] dark:text-[#F8F6EF] text-sm focus:outline-hidden ${
                        validationError?.field === 'name'
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-[#E9E2D5] dark:border-[#2A2F2A] focus:border-[#315B4D] dark:focus:border-[#A9BBAA]'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5"
                    >
                      {t.contact.orgLabel}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={senderOrg}
                      onChange={(e) => setSenderOrg(e.target.value)}
                      placeholder={t.contact.orgPlaceholder}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-sm focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5"
                  >
                    {t.contact.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    value={messageTopic}
                    onChange={(e) => setMessageTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] text-sm focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                  >
                    {t.contact.topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#252522] dark:text-[#E2E6DF] mb-1.5"
                  >
                    {t.contact.messageLabel} <span className="text-[#315B4D] dark:text-[#A9BBAA]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    ref={messageInputRef}
                    rows={4}
                    value={messageText}
                    onChange={(e) => {
                      setMessageText(e.target.value);
                      if (validationError?.field === 'message') setValidationError(null);
                    }}
                    aria-invalid={validationError?.field === 'message'}
                    className={`w-full px-3.5 py-2.5 bg-white dark:bg-[#141614] border rounded-lg text-[#252522] dark:text-[#F8F6EF] text-sm focus:outline-hidden resize-none ${
                      validationError?.field === 'message'
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-[#E9E2D5] dark:border-[#2A2F2A] focus:border-[#315B4D] dark:focus:border-[#A9BBAA]'
                    }`}
                  />
                </div>

                {/* Accessible Validation Feedback Banner */}
                {validationError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 px-3.5 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-800 dark:text-red-300"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{validationError.message}</span>
                  </div>
                )}

                {!validationError && validationSuccess && (
                  <div
                    role="status"
                    className="flex items-start gap-2 px-3.5 py-2.5 rounded-lg bg-[#EEF3EE] dark:bg-[#19221B] border border-[#D4DFD5] dark:border-[#2B372D] text-xs text-[#315B4D] dark:text-[#A9BBAA]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{t.contact.validationReady}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDispatchClick}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.contact.sendWaBtn}</span>
                  </a>

                  <a
                    href={mailtoHref}
                    onClick={handleDispatchClick}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#141614] hover:bg-[#E9E2D5]/55 dark:hover:bg-[#242924] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4 text-[#315B4D] dark:text-[#A9BBAA]" />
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
