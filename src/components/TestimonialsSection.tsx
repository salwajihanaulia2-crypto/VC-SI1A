import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Quote, Edit3, Plus, Trash2, RotateCcw } from 'lucide-react';
import { TestimonialItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

const CUSTOM_TESTI_STORAGE_KEY = 'salwa_custom_testimonials_v1';

export const TestimonialsSection: React.FC = () => {
  const { t } = useLanguage();

  const [customTestimonials, setCustomTestimonials] = useState<TestimonialItem[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_TESTI_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as TestimonialItem[];
    } catch {
      // ignore
    }
    return [];
  });

  const [isAdding, setIsAdding] = useState(false);
  const [quote, setQuote] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [organization, setOrganization] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_TESTI_STORAGE_KEY, JSON.stringify(customTestimonials));
    } catch {
      // ignore
    }
  }, [customTestimonials]);

  const displayedTestimonials =
    customTestimonials.length > 0 ? customTestimonials : t.testimonials.items;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote.trim() || !authorName.trim()) return;
    const newItem: TestimonialItem = {
      id: `custom-test-${Date.now()}`,
      quote: quote.trim(),
      authorName: authorName.trim(),
      authorRole: authorRole.trim() || '—',
      organization: organization.trim() || '—',
      isPlaceholder: false,
    };
    setCustomTestimonials((prev) => [newItem, ...prev]);
    setQuote('');
    setAuthorName('');
    setAuthorRole('');
    setOrganization('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setCustomTestimonials((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setCustomTestimonials([]);
    try {
      localStorage.removeItem(CUSTOM_TESTI_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="testimonials"
      className="py-16 lg:py-24 editorial-paper border-b border-[#E9E2D5] dark:border-[#2A2F2A] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-[#315B4D] dark:text-[#A9BBAA] font-medium">
                {t.testimonials.kicker}
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#252522] dark:text-[#F8F6EF] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.testimonials.title}
              </h2>
              <p className="text-base text-[#5A5852] dark:text-[#B2B5AE] leading-relaxed">
                {t.testimonials.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAdding(!isAdding)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#252522] dark:text-[#F8F6EF] bg-white dark:bg-[#1B1E1B] hover:bg-[#E9E2D5]/60 dark:hover:bg-[#242924] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg transition-colors self-start md:self-auto shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#315B4D] dark:text-[#A9BBAA]" />
              <span>{isAdding ? t.testimonials.closeFormBtn : t.testimonials.addBtn}</span>
            </button>
          </div>

          {/* Add Form */}
          {isAdding && (
            <form
              onSubmit={handleAdd}
              className="bg-white dark:bg-[#1B1E1B] rounded-2xl border border-[#E9E2D5] dark:border-[#2A2F2A] p-6 space-y-4 text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-[#E9E2D5] dark:border-[#2A2F2A] pb-3">
                <span className="font-bold text-[#252522] dark:text-[#F8F6EF]">
                  {t.testimonials.formTitle}
                </span>
                {customTestimonials.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs text-[#5A5852] dark:text-[#B2B5AE] hover:text-[#252522] dark:hover:text-[#F8F6EF]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.testimonials.resetBtn}</span>
                  </button>
                )}
              </div>
              <textarea
                rows={3}
                required
                placeholder={t.testimonials.quotePlaceholder}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.testimonials.namePlaceholder}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.testimonials.rolePlaceholder}
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
                <input
                  type="text"
                  placeholder={t.testimonials.orgPlaceholder}
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="px-3 py-2 bg-[#F8F6EF] dark:bg-[#141614] border border-[#E9E2D5] dark:border-[#2A2F2A] rounded-lg text-[#252522] dark:text-[#F8F6EF] focus:outline-hidden focus:border-[#315B4D] dark:focus:border-[#A9BBAA]"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F8F6EF] dark:text-[#141614] bg-[#315B4D] dark:bg-[#A9BBAA] hover:bg-[#25473C] dark:hover:bg-[#BFCFBF] rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.testimonials.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayedTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className={`p-7 rounded-2xl border flex flex-col justify-between space-y-6 transition-colors ${
                  item.isPlaceholder
                    ? 'bg-white/70 dark:bg-[#1B1E1B]/70 border-dashed border-[#D3CBB8] dark:border-[#363E36]'
                    : 'bg-white dark:bg-[#1B1E1B] border-[#E9E2D5] dark:border-[#2A2F2A]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="w-5 h-5 text-[#315B4D]/60 dark:text-[#A9BBAA]/60" />
                    <div className="flex items-center gap-2">
                      {item.isPlaceholder && (
                        <span className="text-[11px] font-mono text-[#7C7970] dark:text-[#8E938B]">
                          {t.testimonials.templateBadge}
                        </span>
                      )}
                      {!item.isPlaceholder && (
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="p-1 text-[#7C7970] hover:text-red-600 dark:hover:text-red-400 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#252522] dark:text-[#E2E6DF] leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#E9E2D5] dark:border-[#2A2F2A] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[#252522] dark:text-[#F8F6EF]">
                      {item.authorName}
                    </div>
                    <div className="text-xs text-[#5A5852] dark:text-[#B2B5AE]">
                      {item.authorRole} · {item.organization}
                    </div>
                  </div>
                  {item.isPlaceholder && (
                    <button
                      type="button"
                      onClick={() => setIsAdding(true)}
                      className="text-xs font-semibold text-[#315B4D] dark:text-[#A9BBAA] hover:underline underline-offset-4 shrink-0"
                    >
                      {t.testimonials.fillBtn}
                    </button>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
