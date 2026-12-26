import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ClipboardCheck,
  Clock,
  HeartPulse,
  IdCard,
  Info,
  Instagram,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Video,
  Youtube,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  CLINIC_DIRECT_PHONE,
  CLINIC_KSA_WHATSAPP_URL,
  CLINIC_WHATSAPP_URL,
  DOCTOR_BUSINESS_CARD_URL,
  DOCTOR_INSTAGRAM_URL,
  DOCTOR_PORTRAIT_PATH,
  DOCTOR_TIKTOK_URL,
  DOCTOR_YOUTUBE_URL,
  WHATSAPP_ONLY_CONTACT_NOTE,
} from '../data/doctorChatKnowledge';
import {UI_COPY} from '../data/translations';
import type {ConsultationMode, Lang, PageId} from '../types/medical';
import {TikTokIcon} from './SocialIcons';

interface HeroSectionProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigate: (page: PageId) => void;
  onStartBooking: (mode?: ConsultationMode) => void;
}

function AnimatedCounter({target, suffix}: {target: number; suffix: string}) {
  const [count, setCount] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frame = 0;
    const totalFrames = 28;
    setCount(0);
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <span className="font-mono-num tabular-nums">
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function HeroSection({lang, onNavigate, onStartBooking}: HeroSectionProps) {
  const t = UI_COPY[lang];
  const [imgError, setImgError] = useState(false);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="hero-medical-grid relative overflow-hidden bg-white">
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-8 pb-20 sm:px-6 lg:pt-12 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Copy Column (Right in RTL, Left in LTR) */}
          <div className="flex flex-col items-start lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#EBF3F7] px-3.5 py-1.5 text-xs font-semibold text-[#14364B]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1E6085]" />
              <span>{t.hero.kicker}</span>
            </div>

            <h1
              className="font-display mt-5 font-extrabold tracking-tight text-[#14364B]"
              style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                lineHeight: lang === 'ar' ? 1.24 : 1.12,
                textWrap: 'balance',
              }}
            >
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E6270] sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Clean Credential Meta Line */}
            <p className="mt-3 text-xs font-medium text-[#1E6085]">
              {t.hero.credentialsLine}
            </p>

            {/* Primary & Secondary Action Pair matching visual identity */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartBooking('online')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#14364B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0D2636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6085]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#14364B]/35 bg-white px-6 py-3.5 text-sm font-bold text-[#14364B] transition-colors hover:border-[#14364B] hover:bg-[#EBF3F7]/60"
              >
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>

            {/* Quiet Trust Row matching the reference visual identity */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#4E6270]">
              <span className="inline-flex items-center gap-1.5">
                <Video className="h-4 w-4 text-[#1E6085]" />
                <span>{lang === 'ar' ? 'استشارة أونلاين فورية' : 'Online Consultation'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#1E6085]" />
                <span>{lang === 'ar' ? 'سرية وخصوصية تامة' : 'Full Privacy'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#1E6085]" />
                <span>{lang === 'ar' ? 'متاح يومياً بدون تسجيل دخول' : 'Available Daily · No Login'}</span>
              </span>
            </div>

            {/* Direct WhatsApp & Call Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#DCE6EC] pt-5 w-full max-w-xl">
              <a
                href={CLINIC_KSA_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-emerald-700/25 bg-emerald-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/70"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                <span>{t.hero.whatsappKsaCta}</span>
              </a>

              <a
                href={CLINIC_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-emerald-700/25 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-50/70"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                <span>{t.hero.whatsappJoCta}</span>
              </a>

              <a
                href={`tel:${CLINIC_DIRECT_PHONE}`}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#DCE6EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#14364B] transition-colors hover:bg-[#EBF3F7]/60"
              >
                <Phone className="h-3.5 w-3.5 text-[#1E6085]" />
                <span>{t.hero.callCta}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="cursor-pointer whitespace-nowrap shrink-0 px-2 py-2 text-xs font-semibold text-[#1E6085] hover:underline"
              >
                {t.nav.reviews}
              </button>
            </div>

            {/* Bilingual WhatsApp-only policy note */}
            <div className="mt-3 flex max-w-xl items-start gap-2 rounded-lg border border-amber-200/90 bg-amber-50/80 px-3.5 py-2 text-xs leading-relaxed text-amber-950">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
              <span>{WHATSAPP_ONLY_CONTACT_NOTE[lang]}</span>
            </div>
          </div>

          {/* Framed Doctor Portrait Column (Left in RTL, Right in LTR) */}
          <div className="relative flex flex-col items-center lg:col-span-5">
            <div className="relative w-full max-w-[380px] pt-4 pb-2">
              {/* Signature Offset Steel-Blue Backing Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-2 bottom-16 -rotate-2 rounded-[28px] bg-[#1E6085] shadow-md"
              />

              {/* Subtle Floating Medical Icon Motifs matching mockup identity */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -start-5 top-12 z-20 h-12 w-12 items-center justify-center rounded-xl border border-[#E3ECF1] bg-white text-[#14364B] shadow-md"
              >
                <Calendar className="h-5 w-5 text-[#1E6085]" />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -end-5 top-16 z-20 h-12 w-12 items-center justify-center rounded-xl border border-[#E3ECF1] bg-white text-[#14364B] shadow-md"
              >
                <HeartPulse className="h-5 w-5 text-[#B31920]" />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -start-4 bottom-28 z-20 h-11 w-11 items-center justify-center rounded-xl border border-[#E3ECF1] bg-white text-[#1E6085] shadow-md"
              >
                <Video className="h-5 w-5" />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -end-4 bottom-24 z-20 h-11 w-11 items-center justify-center rounded-xl border border-[#E3ECF1] bg-white text-[#14364B] shadow-md"
              >
                <ClipboardCheck className="h-5 w-5 text-[#1E6085]" />
              </div>

              {/* Clean White-Bordered Portrait Card */}
              <div className="relative z-10 overflow-hidden rounded-[26px] border-4 border-white bg-white shadow-xl">
                {!imgError ? (
                  <img
                    src={DOCTOR_PORTRAIT_PATH}
                    alt={
                      lang === 'ar'
                        ? 'د. معتصم النسور — أخصائي أول طب الأسرة والبورد الأردني'
                        : 'Dr. Motasem Alnsour — Jordanian Board of Family Medicine'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="aspect-[4/4.35] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/4.35] flex-col items-center justify-center bg-[#EBF3F7] p-8 text-center">
                    <div className="font-display text-2xl font-bold text-[#14364B]">{t.hero.doctorCaptionTitle}</div>
                    <p className="mt-2 text-sm text-[#4E6270]">{t.hero.doctorCaptionSub}</p>
                  </div>
                )}

                {/* Social Channels & Digital Business Card Strip */}
                <div className="grid grid-cols-2 border-t border-[#E3ECF1] bg-[#F6FAFC]">
                  <a
                    href={DOCTOR_YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border-b border-e border-[#E3ECF1] px-3 py-2.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50/70"
                  >
                    <Youtube className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.hero.youtubeCta}</span>
                  </a>
                  <a
                    href={DOCTOR_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border-b border-[#E3ECF1] px-3 py-2.5 text-xs font-semibold text-pink-700 transition-colors hover:bg-pink-50/70"
                  >
                    <Instagram className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.hero.instagramCta}</span>
                  </a>
                  <a
                    href={DOCTOR_TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border-e border-[#E3ECF1] px-3 py-2.5 text-xs font-semibold text-[#14364B] transition-colors hover:bg-[#EBF3F7]"
                  >
                    <TikTokIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.hero.tiktokCta}</span>
                  </a>
                  <a
                    href={DOCTOR_BUSINESS_CARD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#1E6085] transition-colors hover:bg-[#EBF3F7]"
                  >
                    <IdCard className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.hero.businessCardCta}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Flowing Crimson Wave Divider matching uploaded visual identity */}
      <div aria-hidden="true" className="relative z-20 -mt-10 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[68px] w-full sm:h-[92px]"
        >
          {/* Flowing Crimson Ribbon Accent */}
          <path
            d="M0,74 C210,118 460,26 760,58 C1050,90 1265,30 1440,12 L1440,120 L0,120 Z"
            fill="#B31920"
          />
          {/* Clean Pure White Curve Below */}
          <path
            d="M0,92 C240,132 510,36 800,72 C1070,104 1280,48 1440,28 L1440,120 L0,120 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Clean 4-Column Clinical Statistics Strip on White Below the Wave */}
      <div className="relative z-20 bg-white pt-2 pb-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#DCE6EC] bg-[#F8FBFD] p-5 md:grid-cols-4 md:gap-6">
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between border-[#DCE6EC] md:border-e md:pe-4 md:last:border-e-0"
              >
                <div className="text-2xl font-extrabold text-[#14364B] sm:text-3xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs font-semibold text-[#4E6270] sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
