import {Calendar, Menu, X} from 'lucide-react';
import {useState} from 'react';
import {SITE_LOGO_PATH} from '../data/doctorChatKnowledge';
import {UI_COPY} from '../data/translations';
import type {Lang, PageId} from '../types/medical';

interface HeaderProps {
  lang: Lang;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
}

export function Header({lang, activePage, onNavigate, onToggleLang}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  const navItems: {id: PageId; label: string}[] = [
    {id: 'about', label: t.nav.about},
    {id: 'family-medicine', label: t.nav.familyMedicine},
    {id: 'services', label: t.nav.services},
    {id: 'knowledge', label: t.nav.knowledge},
    {id: 'assessments', label: t.nav.assessments},
  ];

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3ECF1] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-4 py-2.5 sm:px-6 lg:gap-8">
        {/* Zone 1: Clean single-row Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display inline-flex cursor-pointer items-center gap-3 text-lg font-extrabold tracking-tight text-[#14364B] transition-colors hover:text-[#1E6085] whitespace-nowrap shrink-0 sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6085]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DCE6EC] bg-white p-0.5 sm:h-16 sm:w-16">
            <img
              src={SITE_LOGO_PATH}
              alt={lang === 'ar' ? 'شعار طب الأسرة — د. معتصم النسور' : 'Family Medicine Logo — Dr. Motasem Alnsour'}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </span>
          <span>{t.brandName}</span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer border-b-2 py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6085] ${
                  isActive
                    ? 'border-[#B31920] text-[#14364B]'
                    : 'border-transparent text-slate-600 hover:border-[#1E6085]/40 hover:text-[#14364B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language toggle + 1 Primary Navy CTA Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="hidden sm:inline-flex cursor-pointer items-center px-2 py-1.5 text-xs font-bold text-[#14364B] transition-colors hover:text-[#1E6085] whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'EN' : 'AR'}
          </button>

          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#14364B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2636] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6085]"
          >
            <Calendar className="h-4 w-4" />
            <span>{t.nav.bookCta}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE6EC] text-[#14364B] hover:bg-[#EBF3F7] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`rounded-lg px-3 py-2.5 text-start text-sm font-medium ${
                activePage === 'home' ? 'bg-slate-100 text-[#0B3C5D]' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`rounded-lg px-3 py-2.5 text-start text-sm font-medium ${
                  activePage === item.id ? 'bg-slate-100 text-[#0B3C5D]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('reviews')}
              className={`rounded-lg px-3 py-2.5 text-start text-sm font-medium ${
                activePage === 'reviews' ? 'bg-slate-100 text-[#0B3C5D]' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.nav.reviews}
            </button>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileOpen(false);
                }}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.nav.langSwitch}
              </button>
              <button
                type="button"
                onClick={() => handleNav('booking')}
                className="rounded-lg bg-[#0B3C5D] px-4 py-2 text-sm font-semibold text-white"
              >
                {t.nav.bookCta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
