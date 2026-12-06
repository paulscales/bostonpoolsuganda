import { useState, type ReactNode } from 'react';
import { Phone, Star, Clock, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/bostonPoolsData';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  highlights?: string[];
  statValue?: string;
  statLabel?: string;
  children?: ReactNode;
  compact?: boolean;
  extraBottomPadding?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  highlights,
  statValue,
  statLabel,
  children,
  compact = false,
  extraBottomPadding = false,
}: PageHeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="pt-[68px] bg-[#071E3D]">
      {/* Royal Blue Top Utility Strip matching template header band */}
      <div className="bg-[#0057B8] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={COMPANY_INFO.phoneTel}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FACC15] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>Phone: {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-white/90 tabular-nums">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY_INFO.statusNote}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
              ))}
            </div>
            <span className="font-semibold tabular-nums">{COMPANY_INFO.rating}</span>
            <span className="text-white/85 tabular-nums">
              Based on {COMPANY_INFO.reviewCount} Google Reviews
            </span>
          </div>
        </div>
      </div>

      {/* Diagonal Navy Overlay + Full-Bleed Photography Hero */}
      <section className="relative overflow-hidden bg-[#071E3D] text-white">
        {/* Background Photo */}
        {!imgError && (
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Mobile / Tablet Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(125deg, rgba(7, 30, 61, 0.94) 0%, rgba(7, 30, 61, 0.84) 60%, rgba(7, 30, 61, 0.65) 100%)',
          }}
        />

        {/* Desktop Template Diagonal Dark Navy Wedge + Royal Blue Seam */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[#0057B8] hero-diagonal-edge"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[#071E3D]/95 hero-diagonal-wedge"
        />

        {/* Content Grid */}
        <div
          className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
            compact
              ? 'py-14 sm:py-16'
              : extraBottomPadding
              ? 'pt-14 pb-28 sm:pt-20 sm:pb-36 lg:pt-20 lg:pb-40'
              : 'py-16 sm:py-24 lg:py-24'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-xs font-medium text-slate-100 mb-5">
                <span className="px-1.5 py-0.5 rounded bg-[#0057B8] text-[11px] font-bold uppercase tracking-wide text-white">
                  Boston Pools
                </span>
                <span>{eyebrow}</span>
              </div>

              <h1
                className="font-display font-extrabold uppercase tracking-tight text-white text-balance leading-[0.98]"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
              >
                {title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {subtitle}
              </p>

              {highlights && highlights.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white">
                  {highlights.map((item) => (
                    <li key={item} className="inline-flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {children && <div className="mt-7">{children}</div>}
            </div>

            {/* Template Callout Stat Box overlapping the diagonal seam */}
            {statValue && statLabel && (
              <div className="lg:col-span-5 flex lg:justify-start">
                <div className="bg-[#071E3D]/90 backdrop-blur-sm border-2 border-white/85 rounded-xl px-6 py-5 max-w-[230px] shadow-xl">
                  <p className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-none tabular-nums">
                    {statValue}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-200 leading-snug">
                    {statLabel}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
