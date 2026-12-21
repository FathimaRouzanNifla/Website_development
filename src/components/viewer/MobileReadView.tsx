import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import {
  ADDITIONAL_DEV_SERVICES,
  BRAND_INFO,
  COMPARISON_NOTE,
  CUSTOM_APP_QUOTE_NOTE,
  DEVELOPMENT_PACKAGES,
  EXCLUSION_GROUPS,
  EXCLUSION_NOTE,
  FAQ_ITEMS,
  PAYMENT_MILESTONES,
  PAYMENT_MILESTONE_NOTE,
  PROCESS_STAGES,
  RECOMMENDATION_OPTIONS,
  REDESIGN_AUDIT_STEPS,
  REDESIGN_PRICING_NOTE,
  REDESIGN_REVIEW_AREAS,
  REDESIGN_SERVICES,
  SUBSCRIPTION_ADDONS,
  SUBSCRIPTION_ADDON_NOTE,
  SUBSCRIPTION_BILLING_TERMS,
  SUBSCRIPTION_COMPARISON,
  SUBSCRIPTION_DURATION_TERMS,
  SUBSCRIPTION_INCLUDED_TERMS,
  SUBSCRIPTION_OWNERSHIP_INTRO,
  SUBSCRIPTION_OWNERSHIP_TERMS,
  SUBSCRIPTION_PLANS,
  TOTAL_PAGES,
} from '../../data/catalogue';
import { findRecommendation, padPageNumber } from '../../utils/flipbook';
import { LogoMark, StudioPhoto } from '../pages/PageShell';

const PHOTOS = {
  cover: '/src/assets/images/genvibe_cover_hero_1797687759455.jpg',
  starter: '/src/assets/images/genvibe_starter_site_1797688121008.jpg',
  professional: '/src/assets/images/genvibe_professional_site_1797688122100.jpg',
  ecommerce: '/src/assets/images/genvibe_ecommerce_store_1797688120913.jpg',
  custom: '/src/assets/images/genvibe_custom_app_1797688121034.jpg',
  subStarter: '/src/assets/images/genvibe_sub_starter_1797688141521.jpg',
  subBusiness: '/src/assets/images/genvibe_sub_business_1797688140989.jpg',
  subStore: '/src/assets/images/genvibe_sub_store_1797688143403.jpg',
  redesignAudit: '/src/assets/images/genvibe_redesign_audit_1797693782124.jpg',
  backCover: '/src/assets/images/genvibe_back_cover_1797688141881.jpg',
};

const SUMMARY_NAMES: Record<string, string> = {
  starter: 'Starter Website',
  professional: 'Professional Website',
  ecommerce: 'E-Commerce Website',
  custom: 'Custom Web Application',
};

const SUB_HIGHLIGHTS = [
  'Predictable monthly payments.',
  'Managed hosting.',
  'SSL configuration.',
  'Website maintenance.',
  'Security updates.',
  'Regular backups.',
  'Technical support.',
];

interface MobileReadViewProps {
  pageNumber: number;
  onNavigateRequest: (pageNumber: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

function renderComparisonCell(val: string) {
  if (val === 'Yes' || val === 'Included') {
    return (
      <span className="inline-flex items-center justify-center gap-1 font-semibold text-[#092653]">
        <Check className="w-3.5 h-3.5 text-[#62C900] stroke-[2.8]" />
        <span>{val}</span>
      </span>
    );
  }
  if (val === 'No') {
    return (
      <span className="inline-flex items-center justify-center gap-1 text-[#64748B]">
        <Minus className="w-3.5 h-3.5 text-[#94A3B8]" />
        <span>No</span>
      </span>
    );
  }
  return <span className="font-semibold text-[#092653] tabular-nums">{val}</span>;
}

/**
 * Native responsive website reading view for mobile and narrow portrait screens.
 * Mirrors every heading, copy block, table, pricing label, note, and button from
 * Book mode verbatim while reflowing cleanly for phones with horizontal touch swipe.
 */
export const MobileReadView: React.FC<MobileReadViewProps> = ({
  pageNumber,
  onNavigateRequest,
  onPrev,
  onNext,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number; skip: boolean } | null>(null);
  const [selectedRecId, setSelectedRecId] = useState<string>(RECOMMENDATION_OPTIONS[2].id);

  // Reset scroll to the top of each page when switching pages.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [pageNumber]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const insideHScroll = Boolean(target?.closest('[data-hscroll="true"]'));
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
      skip: insideHScroll,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.skip || e.changedTouches.length !== 1) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const elapsed = Date.now() - start.time;

    // Trigger only on deliberate horizontal swipes so vertical scrolling stays natural.
    if (elapsed > 750 || Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy) * 1.35) {
      return;
    }

    if (dx < 0 && pageNumber < TOTAL_PAGES) {
      onNext();
    } else if (dx > 0 && pageNumber > 1) {
      onPrev();
    }
  };

  const renderPage = () => {
    switch (pageNumber) {
      /* PAGE 01 — FRONT COVER */
      case 1:
        return (
          <div className="bg-white text-[#092653] min-h-full flex flex-col">
            <div className="h-[5px] w-full flex shrink-0">
              <div className="w-[78%] bg-[#092653]" />
              <div className="w-[22%] bg-[#62C900]" />
            </div>

            <div className="w-full max-w-2xl mx-auto px-5 pt-6 pb-5 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#092653]/12">
                <img
                  src={BRAND_INFO.logoPath}
                  alt="GenVibe Solutions official logo"
                  referrerPolicy="no-referrer"
                  className="h-16 sm:h-[78px] w-auto object-contain block mix-blend-multiply"
                />
                <div className="text-right">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#092653] font-semibold">
                    {BRAND_INFO.edition.split('|')[1]?.trim() ?? '2026–2027'}
                  </p>
                  <p className="font-display text-[10px] tracking-[0.16em] uppercase text-[#5A6B82] mt-1">
                    {BRAND_INFO.market}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-display text-[22px] sm:text-[24px] font-extrabold tracking-[0.06em] uppercase leading-[1.1] mb-2">
                  <span className="text-[#092653]">GenVibe </span>
                  <span className="text-[#356D00]">Solutions</span>
                </p>
                <h1 className="font-display text-[36px] sm:text-[44px] font-extrabold leading-[0.99] tracking-[-0.03em] text-[#092653]">
                  Website Design
                  <br />
                  <span className="text-[#62C900]">&amp;</span> Development
                </h1>
                <p className="mt-3.5 font-display text-[16px] font-semibold leading-[1.35] text-[#142D4E]">
                  Your Business. Your Digital Presence. Your Next Opportunity.
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.58] text-[#475569]">
                  Professional websites, online stores and custom digital solutions designed to help
                  businesses establish, operate and expand their online presence.
                </p>
              </div>
            </div>

            <StudioPhoto
              src={PHOTOS.cover}
              alt="Minimalist architectural design studio desk with sleek display showing a clean navy and green digital interface"
              className="w-full aspect-[4/3] sm:aspect-[16/10] border-y border-[#092653]/10"
              imgClassName="object-[center_52%]"
              vignetteBottom
            />

            <div className="bg-[#092653] text-white px-5 py-6 mt-auto">
              <div className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8BD93B]">
                    Official Publication
                  </p>
                  <p className="font-display text-[15px] font-bold tracking-[0.04em] uppercase mt-1">
                    {BRAND_INFO.catalogueTitle}
                  </p>
                  <p className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-white/75 mt-1">
                    {BRAND_INFO.edition}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-display text-[12px] font-bold tracking-[0.16em] uppercase text-[#8BD93B]">
                    {BRAND_INFO.mantra}
                  </p>
                  <p className="font-mono text-[10px] text-white/70 mt-1">{BRAND_INFO.market}</p>
                </div>
              </div>
            </div>
          </div>
        );

      /* PAGE 02 — INTRODUCTION */
      case 2:
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#356D00] pt-2">
                    Welcome to GenVibe
                  </p>
                  <LogoMark size="sm" />
                </div>
                <h1 className="mt-2 font-display text-[30px] sm:text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  A BETTER WEBSITE STARTS WITH THE RIGHT APPROACH.
                </h1>
                <div className="mt-3.5 w-14 h-[3px] bg-[#62C900]" />
                <div className="mt-3.5 space-y-2.5 text-[15px] leading-[1.58] text-[#334155]">
                  <p>
                    Your website is often the first interaction customers have with your business.
                  </p>
                  <p>
                    GenVibe Solutions provides professional website design, development, e-commerce
                    and custom application services to help businesses establish a strong digital
                    presence.
                  </p>
                </div>
                <p className="mt-4 font-display text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#092653]">
                  We offer two flexible ways to build your online presence:
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-white border border-[#092653]/12 p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#356D00]">
                      01 — PROJECT MODEL
                    </p>
                    <h2 className="mt-1 font-display text-[19px] font-extrabold text-[#092653] leading-tight">
                      ONE-TIME WEBSITE DEVELOPMENT
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-[1.52] text-[#475569]">
                      Purchase your website through a project-based development arrangement.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigateRequest(3)}
                      className="mt-3.5 inline-flex items-center gap-1.5 font-display text-[12px] font-bold uppercase tracking-[0.1em] text-[#092653] border-b-2 border-[#62C900] pb-0.5 cursor-pointer"
                    >
                      Explore Packages <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="hidden min-[400px]:flex w-[82px] h-[82px] shrink-0 bg-[#092653] p-3 flex-col justify-between text-white">
                    <span className="font-mono text-[9.5px] text-[#8BD93B]">OWN</span>
                    <div>
                      <div className="h-[3px] w-full bg-[#62C900] mb-1.5" />
                      <span className="font-display text-[9px] font-bold uppercase tracking-[0.08em] leading-tight block">
                        Project Handover
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#092653] text-white p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#8BD93B]">
                      02 — MANAGED MODEL
                    </p>
                    <h2 className="mt-1 font-display text-[19px] font-extrabold text-white leading-tight">
                      WEBSITE SUBSCRIPTION PLANS
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-[1.52] text-white/80">
                      Launch a professional managed website through predictable monthly payments.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigateRequest(8)}
                      className="mt-3.5 inline-flex items-center gap-1.5 font-display text-[12px] font-bold uppercase tracking-[0.1em] text-[#8BD93B] border-b-2 border-[#62C900] pb-0.5 cursor-pointer"
                    >
                      Explore Subscriptions <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="hidden min-[400px]:flex w-[82px] h-[82px] shrink-0 bg-[#142D4E] border border-white/15 p-3 flex-col justify-between">
                    <span className="font-mono text-[9.5px] text-[#8BD93B]">MONTHLY</span>
                    <div>
                      <div className="flex gap-1 mb-1.5">
                        <span className="h-[11px] w-2 bg-[#62C900]" />
                        <span className="h-[11px] w-2 bg-[#8BD93B]" />
                        <span className="h-[11px] w-2 bg-white/40" />
                        <span className="h-[11px] w-2 bg-white/25" />
                      </div>
                      <span className="font-display text-[9px] font-bold uppercase tracking-[0.06em] leading-tight block text-white">
                        Fully Managed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#092653]/15 pt-4 space-y-1.5">
                <p className="text-[14px] leading-[1.55] text-[#475569]">
                  One-time development gives customers a separately scoped website project, while
                  subscriptions provide an ongoing managed website service.
                </p>
                <p className="font-display text-[12px] font-bold tracking-[0.14em] uppercase text-[#092653]">
                  {BRAND_INFO.tagline}
                </p>
              </div>
            </div>
          </div>
        );

      /* PAGE 03 — ONE-TIME DEVELOPMENT OVERVIEW */
      case 3:
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                    Part 01 · Project Ownership
                  </p>
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#092653]">
                    4 Packages
                  </span>
                </div>
                <h1 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold leading-[1.04] tracking-[-0.025em]">
                  BUILD IT ONCE.
                  <br />
                  <span className="text-[#356D00]">OWN YOUR WEBSITE.</span>
                </h1>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#475569]">
                  For businesses that prefer a project-based investment in website design and
                  development.
                </p>
              </div>

              <div className="space-y-3">
                {DEVELOPMENT_PACKAGES.map((pkg, index) => {
                  const isFeaturedDark = index === 3;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onNavigateRequest(pkg.pageNumber)}
                      className={`w-full text-left p-4.5 border cursor-pointer space-y-2.5 ${
                        isFeaturedDark
                          ? 'bg-[#092653] text-white border-[#092653]'
                          : index === 2
                          ? 'bg-[#F7F9F5] text-[#092653] border-[#62C900]/45'
                          : 'bg-white text-[#092653] border-[#092653]/14'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`font-display text-[28px] font-extrabold leading-none tabular-nums shrink-0 ${
                            isFeaturedDark ? 'text-[#8BD93B]' : 'text-[#62C900]'
                          }`}
                        >
                          {pkg.number}
                        </span>
                        <div className="min-w-0">
                          <h2 className="font-display text-[16px] font-extrabold tracking-[0.02em] leading-tight">
                            {pkg.name}
                          </h2>
                          <p
                            className={`mt-1 text-[13.5px] leading-[1.45] ${
                              isFeaturedDark ? 'text-white/75' : 'text-[#5A6B82]'
                            }`}
                          >
                            {pkg.bestFor}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 ${
                          isFeaturedDark ? 'border-white/15' : 'border-[#092653]/10'
                        }`}
                      >
                        <div>
                          <p
                            className={`font-mono text-[14px] font-semibold tabular-nums ${
                              isFeaturedDark ? 'text-[#8BD93B]' : 'text-[#092653]'
                            }`}
                          >
                            {pkg.sriLankaPrice}
                          </p>
                          <p
                            className={`font-mono text-[12px] tabular-nums mt-0.5 ${
                              isFeaturedDark ? 'text-white/75' : 'text-[#356D00]'
                            }`}
                          >
                            {pkg.internationalPrice}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                            isFeaturedDark ? 'text-white/75' : 'text-[#5A6B82]'
                          }`}
                        >
                          Page 0{pkg.pageNumber} <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t-2 border-[#092653] pt-3">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#5A6B82] mb-2">
                  <span>Summary Rate Table</span>
                  <span>Sri Lanka · International</span>
                </div>
                {/* Stacked mobile rows (zero horizontal scroll or clipped prices) */}
                <div className="sm:hidden divide-y divide-[#092653]/10">
                  {DEVELOPMENT_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <span className="font-semibold text-[13.5px] text-[#092653] leading-snug">
                        {SUMMARY_NAMES[pkg.id] ?? pkg.name}
                      </span>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-[13px] font-semibold tabular-nums text-[#092653] whitespace-nowrap">
                          {pkg.sriLankaPrice}
                        </p>
                        <p className="font-mono text-[12px] tabular-nums text-[#475569] whitespace-nowrap mt-0.5">
                          {pkg.internationalPrice}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Tablet/wide mobile 3-column table */}
                <div className="hidden sm:block">
                  <table className="w-full text-[13px] border-collapse">
                    <tbody>
                      {DEVELOPMENT_PACKAGES.map((pkg) => (
                        <tr key={pkg.id} className="border-b border-[#092653]/10 last:border-b-0">
                          <td className="py-2 pr-2 font-semibold text-[#092653]">
                            {SUMMARY_NAMES[pkg.id] ?? pkg.name}
                          </td>
                          <td className="py-2 px-2 text-right font-mono tabular-nums text-[#092653] whitespace-nowrap">
                            {pkg.sriLankaPrice}
                          </td>
                          <td className="py-2 pl-2 text-right font-mono tabular-nums text-[#475569] whitespace-nowrap">
                            {pkg.internationalPrice}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );

      /* PAGE 04 — STARTER WEBSITE */
      case 4: {
        const pkg = DEVELOPMENT_PACKAGES[0];
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-[#092653]/14 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                    One-Time Development
                  </p>
                  <h1 className="mt-2 font-display text-[34px] sm:text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em]">
                    STARTER
                    <br />
                    WEBSITE
                  </h1>
                </div>
                <span className="font-display text-[48px] sm:text-[68px] font-extrabold leading-[0.82] tracking-[-0.05em] text-[#62C900] tabular-nums select-none shrink-0">
                  {pkg.number}
                </span>
              </div>

              <StudioPhoto
                src={PHOTOS.starter}
                alt="Silver laptop on a minimalist light stone desk displaying a crisp navy and green business website"
                className="w-full aspect-[16/10] border border-[#092653]/12"
                imgClassName="object-[center_45%]"
              />

              <div className="bg-[#092653] text-white p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8BD93B]">
                    Sri Lanka
                  </p>
                  <p className="font-display text-[24px] font-extrabold tabular-nums tracking-[-0.02em] mt-0.5">
                    {pkg.sriLankaPrice}
                  </p>
                </div>
                <div className="pt-3.5 sm:pt-0 border-t sm:border-t-0 sm:border-l border-white/20 sm:pl-5 sm:text-right">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/70">
                    International
                  </p>
                  <p className="font-display text-[22px] font-bold tabular-nums text-[#8BD93B] mt-0.5">
                    {pkg.internationalPrice}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A6B82]">
                  Best for
                </p>
                <p className="mt-1 text-[15px] font-medium leading-[1.5] text-[#092653]">
                  {pkg.bestFor}
                </p>
              </div>

              <div className="pt-3 border-t border-[#092653]/12">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-3">
                  {pkg.featuresLabel}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[15px] text-[#334155]">
                      <Check className="w-4 h-4 text-[#62C900] shrink-0 mt-1 stroke-[2.7]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F7F9F5] border border-[#092653]/14 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
                  Important
                </span>
                <p className="text-[13.5px] font-medium text-[#092653] sm:text-right">
                  {CUSTOM_APP_QUOTE_NOTE}
                </p>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 05 — PROFESSIONAL WEBSITE */
      case 5: {
        const pkg = DEVELOPMENT_PACKAGES[1];
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="bg-[#092653] text-white px-5 py-6">
              <div className="w-full max-w-2xl mx-auto">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[#8BD93B]">
                    One-Time Development · {pkg.number}
                  </span>
                  <span className="w-12 h-[3px] bg-[#62C900]" />
                </div>
                <h1 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold leading-[1.04] tracking-[-0.025em]">
                  PROFESSIONAL WEBSITE
                </h1>
                <p className="mt-2 text-[14.5px] leading-[1.52] text-white/80">{pkg.bestFor}</p>
              </div>
            </div>

            <StudioPhoto
              src={PHOTOS.professional}
              alt="Frameless desktop monitor and smartphone on a dark navy slate desk displaying a responsive corporate website"
              className="w-full aspect-[16/10] border-b-4 border-[#62C900]"
              imgClassName="object-[center_42%]"
              darkSurface
            />

            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="border-b border-[#092653]/15 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:items-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#356D00] font-semibold">
                    Sri Lanka Investment
                  </p>
                  <p className="font-display text-[26px] font-extrabold tracking-[-0.025em] text-[#092653] tabular-nums mt-0.5">
                    {pkg.sriLankaPrice}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A6B82]">
                    International
                  </p>
                  <p className="font-display text-[22px] font-bold text-[#356D00] tabular-nums mt-0.5">
                    {pkg.internationalPrice}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-3">
                  {pkg.featuresLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.features.map((feat, idx) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 border-b border-[#092653]/10 pb-2"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#62C900] pt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] font-medium text-[#142D4E] leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="bg-white border border-[#092653]/12 px-4 py-3 flex items-center justify-between gap-2 text-[13px] text-[#475569]">
                  <span className="font-semibold text-[#092653]">Custom design &amp; CMS ready</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#356D00]">
                    Up to 10 pages
                  </span>
                </div>
                <div className="bg-[#092653] text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
                    Important
                  </span>
                  <p className="text-[13.5px] text-white/95 sm:text-right">{CUSTOM_APP_QUOTE_NOTE}</p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 06 — E-COMMERCE WEBSITE */
      case 6: {
        const pkg = DEVELOPMENT_PACKAGES[2];
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                    One-Time Development · Online Retail
                  </span>
                  <span className="font-display text-[16px] font-extrabold text-[#62C900] tabular-nums">
                    {pkg.number}
                  </span>
                </div>
                <h1 className="font-display text-[36px] sm:text-[42px] font-extrabold leading-[0.98] tracking-[-0.03em]">
                  E-COMMERCE<span className="text-[#62C900]">.</span>
                  <br />
                  <span className="text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#142D4E]">
                    WEBSITE PACKAGE
                  </span>
                </h1>
              </div>

              <StudioPhoto
                src={PHOTOS.ecommerce}
                alt="Minimalist online retail tabletop featuring ceramic products, tablet, and laptop displaying a clean storefront grid"
                className="w-full aspect-[16/10] border border-[#092653]/12"
                imgClassName="object-[center_48%]"
              />

              <div className="bg-[#62C900] text-[#092653] p-5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                      Sri Lanka
                    </p>
                    <p className="font-display text-[23px] font-extrabold tabular-nums mt-0.5">
                      {pkg.sriLankaPrice}
                    </p>
                  </div>
                  <div className="pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[#092653]/25 sm:pl-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                      International
                    </p>
                    <p className="font-display text-[21px] font-extrabold tabular-nums mt-0.5">
                      {pkg.internationalPrice}
                    </p>
                  </div>
                </div>
                <p className="text-[14px] leading-[1.48] font-medium text-[#092653] pt-2 border-t border-[#092653]/20">
                  {pkg.bestFor}
                </p>
              </div>

              <div>
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-2.5">
                  {pkg.featuresLabel}
                </p>
                <ul className="space-y-2">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-[15px] font-medium text-[#142D4E] border-b border-[#092653]/10 pb-2 last:border-b-0"
                    >
                      <span className="w-2 h-2 bg-[#62C900] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="border-t-2 border-[#092653] pt-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#475569]">
                  <span className="font-semibold text-[#092653]">Up to 50 initial products included</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#356D00]">
                    Single Payment Gateway
                  </span>
                </div>
                <div className="bg-[#F7F9F5] border border-[#092653]/14 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
                    Important
                  </span>
                  <p className="text-[13.5px] font-medium text-[#092653] sm:text-right">
                    {CUSTOM_APP_QUOTE_NOTE}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 07 — CUSTOM WEB APPLICATION */
      case 7: {
        const pkg = DEVELOPMENT_PACKAGES[3];
        return (
          <div className="bg-[#092653] text-white min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8BD93B]">
                    One-Time Development · Enterprise &amp; Bespoke
                  </p>
                  <h1 className="mt-2 font-display text-[32px] sm:text-[36px] font-extrabold leading-[1.03] tracking-[-0.025em]">
                    CUSTOM WEB
                    <br />
                    APPLICATION
                  </h1>
                </div>
                <span className="font-display text-[46px] sm:text-[62px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#62C900] tabular-nums select-none shrink-0">
                  {pkg.number}
                </span>
              </div>

              <p className="text-[15px] leading-[1.55] text-white/80">{pkg.bestFor}</p>

              <StudioPhoto
                src={PHOTOS.custom}
                alt="Executive software engineering workspace with deep navy ambient lighting and a wide monitor showing a web application dashboard"
                className="w-full aspect-[16/10] border border-white/15"
                imgClassName="object-[center_46%]"
                darkSurface
                vignetteBottom
              />

              <div className="border-y border-white/18 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8BD93B]">
                    Sri Lanka Starting From
                  </p>
                  <p className="font-display text-[30px] font-extrabold tabular-nums text-white mt-0.5">
                    {pkg.sriLankaPrice}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                    International Starting From
                  </p>
                  <p className="font-display text-[26px] font-extrabold tabular-nums text-[#8BD93B] mt-0.5">
                    {pkg.internationalPrice}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B] mb-3">
                  {pkg.featuresLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pkg.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-[15px] text-white/92">
                      <Check className="w-4 h-4 text-[#8BD93B] shrink-0 stroke-[2.5]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#142D4E] border border-[#8BD93B]/35 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
                  Important
                </span>
                <p className="text-[13.5px] text-white/92 sm:text-right">{pkg.importantNote}</p>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 08 — SUBSCRIPTION INTRODUCTION */
      case 8:
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-6">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Part 02 · Managed Monthly Model
                </p>
                <h1 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold leading-[1.05] tracking-[-0.025em]">
                  YOUR WEBSITE.
                  <br />
                  WITHOUT THE LARGE
                  <br />
                  <span className="text-[#356D00]">UPFRONT COST.</span>
                </h1>
                <div className="mt-4 w-16 h-[3px] bg-[#62C900]" />
                <p className="mt-4 text-[15px] leading-[1.6] text-[#334155]">
                  Launch your professional website through a predictable monthly subscription.
                  GenVibe manages the technical side while you focus on your business.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-[#092653]/14 p-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#5A6B82]">
                      Model 01
                    </p>
                    <h2 className="mt-1 font-display text-[17px] font-extrabold text-[#092653]">
                      Traditional Development
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.52] text-[#5A6B82]">
                      Large upfront project investment with separate hosting, updates and ongoing
                      technical management.
                    </p>
                  </div>
                  <div className="mt-5 flex items-end gap-1.5 h-[50px] border-b border-[#092653]/18 pb-1">
                    <div className="w-7 h-[46px] bg-[#092653]" />
                    <div className="w-5 h-[8px] bg-[#092653]/20" />
                    <div className="w-5 h-[14px] bg-[#092653]/20" />
                    <div className="w-5 h-[6px] bg-[#092653]/20" />
                    <div className="w-5 h-[18px] bg-[#092653]/20" />
                    <div className="w-5 h-[8px] bg-[#092653]/20" />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#5A6B82]">
                    High initial outlay
                  </p>
                </div>

                <div className="bg-[#092653] text-white p-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8BD93B]">
                      Model 02
                    </p>
                    <h2 className="mt-1 font-display text-[17px] font-extrabold text-white">
                      Managed Subscription
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.52] text-white/78">
                      Smaller setup fee followed by predictable monthly payments covering hosting,
                      security and support.
                    </p>
                  </div>
                  <div className="mt-5 flex items-end gap-1.5 h-[50px] border-b border-white/20 pb-1">
                    <div className="w-7 h-[28px] bg-[#8BD93B]" />
                    <div className="w-5 h-[16px] bg-[#62C900]" />
                    <div className="w-5 h-[16px] bg-[#62C900]" />
                    <div className="w-5 h-[16px] bg-[#62C900]" />
                    <div className="w-5 h-[16px] bg-[#62C900]" />
                    <div className="w-5 h-[16px] bg-[#62C900]" />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#8BD93B]">
                    Predictable monthly rhythm
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#092653]/12 p-5">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-3">
                  Included in Every Managed Subscription
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SUB_HIGHLIGHTS.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[14.5px] text-[#334155]">
                      <Check className="w-4 h-4 text-[#62C900] shrink-0 stroke-[2.6]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t-2 border-[#62C900] pt-3.5">
                <p className="text-[14px] leading-[1.55] text-[#092653] font-medium">
                  Each subscription includes an initial setup fee and a monthly subscription
                  according to the selected plan.
                </p>
              </div>
            </div>
          </div>
        );

      /* PAGE 09 — PLAN A: STARTER SUBSCRIPTION */
      case 9: {
        const plan = SUBSCRIPTION_PLANS[0];
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="border-b border-[#092653]/12 pb-4 space-y-1.5">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  {plan.planCode} · Website Subscription
                </p>
                <h1 className="font-display text-[34px] font-extrabold leading-none tracking-[-0.03em]">
                  {plan.name}
                </h1>
                <p className="text-[14.5px] text-[#5A6B82] leading-snug">{plan.idealFor}</p>
              </div>

              <div className="p-5 bg-[#F7F9F5] border border-[#092653]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#356D00]">
                    Monthly Subscription
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-display text-[36px] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
                      {plan.monthlyLkr}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#5A6B82] uppercase">
                      / MONTH
                    </span>
                  </div>
                </div>
                <div className="pt-3.5 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[#092653]/15 sm:pl-5 sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A6B82]">
                    International
                  </p>
                  <p className="font-display text-[22px] font-extrabold text-[#356D00] tabular-nums leading-tight mt-0.5">
                    {plan.monthlyUsd}
                    <span className="text-[11px] font-mono text-[#5A6B82] font-normal"> / MO</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#092653] font-semibold">
                    Setup: {plan.setupLkr} / {plan.setupUsd}
                  </p>
                </div>
              </div>

              <StudioPhoto
                src={PHOTOS.subStarter}
                alt="Sunlit stone desk with coffee cup, olive sprig, and laptop showing a clean minimalist business website"
                className="w-full aspect-[16/10] border border-[#092653]/10"
                imgClassName="object-[center_48%]"
              />

              <div className="pt-2 border-t border-[#092653]/12">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-3">
                  Included features
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-[14.5px] leading-[1.4] text-[#334155] ${
                        feat.includes('30 minutes')
                          ? 'sm:col-span-2 font-semibold text-[#092653] pt-2 border-t border-[#092653]/10'
                          : ''
                      }`}
                    >
                      <Check className="w-4 h-4 text-[#62C900] shrink-0 mt-0.5 stroke-[2.7]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F7F9F5] border border-[#092653]/14 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
                  Important
                </span>
                <p className="text-[13.5px] font-medium text-[#092653] sm:text-right">
                  {CUSTOM_APP_QUOTE_NOTE}
                </p>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 10 — PLAN B: BUSINESS SUBSCRIPTION */
      case 10: {
        const plan = SUBSCRIPTION_PLANS[1];
        return (
          <div className="bg-[#092653] text-white min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="border-b border-white/15 pb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8BD93B]">
                    {plan.planCode} · Growth &amp; CMS
                  </p>
                  <h1 className="mt-1 font-display text-[36px] font-extrabold leading-none tracking-[-0.03em] text-white">
                    {plan.name}
                  </h1>
                  <p className="mt-2 text-[14.5px] text-white/78">{plan.idealFor}</p>
                </div>
                <div className="bg-[#62C900] text-[#092653] px-4 py-2.5 self-start sm:text-center shrink-0">
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em]">
                    Initial Setup
                  </p>
                  <p className="font-display text-[15px] font-extrabold tabular-nums mt-0.5 whitespace-nowrap">
                    {plan.setupLkr}
                  </p>
                  <p className="font-mono text-[11px] font-semibold tabular-nums">{plan.setupUsd}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:items-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8BD93B]">
                    Monthly Subscription
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-display text-[38px] font-extrabold leading-none tracking-[-0.03em] text-white tabular-nums">
                      {plan.monthlyLkr}
                    </span>
                    <span className="font-mono text-[12px] text-white/65 uppercase">/ MONTH</span>
                  </div>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                    International
                  </p>
                  <p className="font-display text-[26px] font-extrabold text-[#8BD93B] tabular-nums leading-none mt-1">
                    {plan.monthlyUsd}
                    <span className="font-mono text-[11px] font-normal text-white/65"> / MONTH</span>
                  </p>
                </div>
              </div>

              <StudioPhoto
                src={PHOTOS.subBusiness}
                alt="Executive dark navy desk with laptop displaying growth charts and a clean business dashboard"
                className="w-full aspect-[16/10] border border-white/15"
                imgClassName="object-[center_48%]"
                darkSurface
              />

              <div className="pt-2 border-t border-white/15">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#8BD93B] mb-3">
                  {plan.inheritsFrom}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14.5px] text-white/92">
                      <Check className="w-4 h-4 text-[#8BD93B] shrink-0 mt-0.5 stroke-[2.6]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#142D4E] border border-[#8BD93B]/35 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
                  Important
                </span>
                <p className="text-[13.5px] text-white/95 sm:text-right">{CUSTOM_APP_QUOTE_NOTE}</p>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 11 — PLAN C: ONLINE STORE SUBSCRIPTION */
      case 11: {
        const plan = SUBSCRIPTION_PLANS[2];
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="bg-[#092653] text-white p-5 border-b-4 border-[#62C900] space-y-4">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8BD93B]">
                    {plan.planCode} · Managed E-Commerce
                  </p>
                  <h1 className="mt-1.5 font-display text-[32px] font-extrabold leading-[1.02] tracking-[-0.025em]">
                    {plan.name}
                  </h1>
                  <p className="mt-1.5 text-[14px] text-white/78">{plan.idealFor}</p>
                </div>
                <div className="pt-3 border-t border-white/15 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-[30px] font-extrabold leading-none text-[#8BD93B] tabular-nums">
                      {plan.monthlyLkr}
                    </p>
                    <p className="font-mono text-[11px] text-white/75 uppercase tracking-[0.1em] mt-1">
                      / MONTH · {plan.monthlyUsd} / MO
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-white/90 bg-[#142D4E] px-3 py-1.5">
                    Setup: {plan.setupLkr} / {plan.setupUsd}
                  </p>
                </div>
              </div>

              <StudioPhoto
                src={PHOTOS.subStore}
                alt="Minimalist fulfillment desk with matte white and navy retail boxes, tablet, and smartphone showing order analytics"
                className="w-full aspect-[16/10] border border-[#092653]/12"
                imgClassName="object-[center_52%]"
              />

              <div className="bg-white border border-[#092653]/12 p-5">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#356D00] mb-3">
                  {plan.inheritsFrom}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14.5px] text-[#142D4E]">
                      <span className="w-1.5 h-1.5 bg-[#62C900] mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t-2 border-[#092653] pt-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
                  Important
                </span>
                <div className="text-[13.5px] leading-[1.48] text-[#475569] sm:text-right space-y-1">
                  <p>{plan.importantNote}</p>
                  <p className="font-semibold text-[#092653]">{CUSTOM_APP_QUOTE_NOTE}</p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 12 — SUBSCRIPTION COMPARISON */
      case 12:
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Side-by-Side Overview
                </p>
                <h1 className="mt-2 font-display text-[30px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  COMPARE YOUR
                  <br />
                  WEBSITE PLANS
                </h1>
                <p className="mt-2 text-[14.5px] text-[#5A6B82]">
                  Review monthly inclusions across Starter, Business and Online Store subscriptions.
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="sm:hidden font-mono text-[10.5px] text-[#356D00] flex items-center justify-end gap-1">
                  <span>Swipe table to view all plans</span>
                  <ArrowRight className="w-3 h-3" />
                </p>
                <div
                  data-hscroll="true"
                  className="overflow-x-auto overscroll-x-contain gv-scroll-thin border-y-2 border-[#092653]"
                >
                  <table className="w-full min-w-[440px] border-collapse text-[13px] sm:text-[13.5px]">
                    <thead>
                      <tr className="bg-[#092653] text-white">
                        <th className="sticky left-0 z-10 bg-[#092653] py-3 px-2.5 sm:px-3 text-left font-display text-[11px] uppercase tracking-[0.1em] border-r border-white/15">
                          Feature
                        </th>
                        <th className="py-3 px-2 text-center font-display text-[11px] uppercase tracking-[0.08em]">
                          Starter
                          <span className="block font-mono text-[9.5px] text-[#8BD93B] font-normal mt-0.5 whitespace-nowrap">
                            LKR 3,990
                          </span>
                        </th>
                        <th className="py-3 px-2 text-center font-display text-[11px] uppercase tracking-[0.08em] bg-[#142D4E]">
                          Business
                          <span className="block font-mono text-[9.5px] text-[#8BD93B] font-normal mt-0.5 whitespace-nowrap">
                            LKR 6,990
                          </span>
                        </th>
                        <th className="py-3 px-2 text-center font-display text-[11px] uppercase tracking-[0.08em] whitespace-nowrap">
                          Online Store
                          <span className="block font-mono text-[9.5px] text-[#8BD93B] font-normal mt-0.5 whitespace-nowrap">
                            LKR 14,990
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {SUBSCRIPTION_COMPARISON.map((row, idx) => (
                        <tr
                          key={row.feature}
                          className={`${
                            idx % 2 === 1 ? 'bg-[#F7F9F5]' : 'bg-white'
                          } border-b border-[#092653]/10 last:border-b-0`}
                        >
                          <td
                            className={`sticky left-0 z-10 py-2.5 px-2.5 sm:px-3 font-medium text-[#092653] border-r border-[#092653]/10 ${
                              idx % 2 === 1 ? 'bg-[#F7F9F5]' : 'bg-white'
                            }`}
                          >
                            {row.feature}
                          </td>
                          <td className="py-2.5 px-2 text-center whitespace-nowrap">
                            {renderComparisonCell(row.starter)}
                          </td>
                          <td className="py-2.5 px-2 text-center bg-[#092653]/[0.03] whitespace-nowrap">
                            {renderComparisonCell(row.business)}
                          </td>
                          <td className="py-2.5 px-2 text-center whitespace-nowrap">
                            {renderComparisonCell(row.onlineStore)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-[#F7F9F5] border border-[#092653]/14 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
                  Important
                </span>
                <p className="text-[13.5px] font-medium text-[#092653] sm:text-right">
                  {COMPARISON_NOTE}
                </p>
              </div>
            </div>
          </div>
        );

      /* PAGE 13 — ADDITIONAL DEVELOPMENT SERVICES */
      case 13: {
        const categories = ['Web Builds', 'Growth & Performance', 'Systems & Integrations'] as const;
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Add-On Engineering
                </p>
                <h1 className="mt-2 font-display text-[30px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  MORE POSSIBILITIES.
                  <br />
                  <span className="text-[#356D00]">MORE FUNCTIONALITY.</span>
                </h1>
                <p className="mt-2 text-[14.5px] leading-[1.52] text-[#475569]">
                  Expand your website with additional features, integrations and specialised
                  development services.
                </p>
              </div>

              <div className="space-y-4">
                {categories.map((cat, idx) => {
                  const rows = ADDITIONAL_DEV_SERVICES.filter((s) => s.category === cat);
                  return (
                    <div key={cat} className="bg-white border border-[#092653]/12 overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#092653] text-white flex items-center justify-between gap-2">
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em]">
                          0{idx + 1}. {cat}
                        </span>
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#8BD93B]">
                          LKR · USD
                        </span>
                      </div>
                      <div className="divide-y divide-[#092653]/10">
                        {rows.map((row) => (
                          <div
                            key={row.service}
                            className="px-4 py-3 flex flex-col min-[380px]:flex-row min-[380px]:items-start min-[380px]:justify-between gap-1.5 min-[380px]:gap-3"
                          >
                            <span className="font-medium text-[14.5px] text-[#092653] leading-snug">
                              {row.service}
                            </span>
                            <div className="min-[380px]:text-right shrink-0 flex items-center gap-3 min-[380px]:block">
                              <p className="font-mono text-[13px] font-semibold tabular-nums text-[#092653] whitespace-nowrap">
                                {row.sriLanka}
                              </p>
                              <p className="font-mono text-[12px] tabular-nums text-[#356D00] whitespace-nowrap">
                                {row.international}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-[13px] leading-[1.5] text-[#5A6B82] border-t border-[#092653]/15 pt-3">
                Website &amp; SaaS redesign services have no fixed prices — see custom quotation
                details on pages 14–15. Custom quotes are prepared following requirement review.
              </p>
            </div>
          </div>
        );
      }

      /* PAGE 14 — WEBSITE & SAAS REDESIGN – CUSTOM QUOTATION */
      case 14:
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                    Custom Quotation Service
                  </p>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#092653]">
                    No Fixed Prices
                  </span>
                </div>
                <h1 className="mt-2 font-display text-[28px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  Website &amp; SaaS Redesign
                  <br />
                  <span className="text-[#356D00]">– Custom Quotation</span>
                </h1>
                <p className="mt-2.5 text-[14.5px] leading-[1.54] text-[#475569]">
                  Every redesign starts with understanding what already exists. We evaluate your
                  live platform, previous designs and technical needs before proposing a tailored
                  quotation.
                </p>
              </div>

              <StudioPhoto
                src={PHOTOS.redesignAudit}
                alt="UX design review desk with silver laptop displaying a modern SaaS dashboard alongside wireframe sketches"
                className="w-full aspect-[16/10] border border-[#092653]/12"
                imgClassName="object-[center_64%]"
              />

              <div>
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-3">
                  Redesign Services We Offer
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {REDESIGN_SERVICES.map((item) => (
                    <div key={item.number} className="bg-[#F7F9F5] border border-[#092653]/12 p-4">
                      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#092653]/10">
                        <span className="font-mono text-[12px] font-semibold text-[#62C900] tabular-nums">
                          {item.number}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#356D00] font-semibold">
                          Custom Quote
                        </span>
                      </div>
                      <h2 className="font-display text-[16px] font-extrabold text-[#092653] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-[14px] leading-[1.48] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#092653] text-white p-4 border-l-4 border-[#62C900]">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B]">
                  Important Pricing Policy
                </p>
                <p className="mt-1 text-[14px] leading-[1.5] text-white/95 font-medium">
                  {REDESIGN_PRICING_NOTE}
                </p>
              </div>
            </div>
          </div>
        );

      /* PAGE 15 — REDESIGN AUDIT & PROCESS */
      case 15:
        return (
          <div className="bg-[#092653] text-white min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8BD93B]">
                  How Quotation Works
                </p>
                <h1 className="mt-2 font-display text-[30px] sm:text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em]">
                  AUDIT FIRST.
                  <br />
                  <span className="text-[#8BD93B]">CUSTOM QUOTATION</span>
                  <br />
                  SECOND.
                </h1>
                <p className="mt-2.5 text-[14.5px] leading-[1.55] text-white/80">
                  Because every legacy website and SaaS platform has unique design, usability and
                  technical complexity, we prepare your scope, timeline and quotation only after
                  completing an audit.
                </p>
              </div>

              <div className="space-y-3">
                {REDESIGN_AUDIT_STEPS.map((step, idx) => (
                  <div
                    key={step.number}
                    className={`p-4 border flex items-start gap-4 ${
                      idx === 3
                        ? 'bg-[#142D4E] border-[#62C900]/70'
                        : 'bg-[#142D4E]/70 border-white/14'
                    }`}
                  >
                    <span className="font-display text-[26px] font-extrabold leading-none text-[#8BD93B] tabular-nums shrink-0 pt-0.5">
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-[15px] font-extrabold uppercase tracking-[0.04em] text-white">
                        {step.title}
                      </h2>
                      <p className="mt-1 text-[14px] leading-[1.5] text-white/82">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-y border-white/16 py-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B] mb-3">
                  What We Review Before Quoting
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {REDESIGN_REVIEW_AREAS.map((area) => (
                    <div key={area} className="flex items-start gap-2 text-[14px] text-white/92 leading-snug">
                      <Check className="w-4 h-4 text-[#8BD93B] shrink-0 mt-0.5 stroke-[2.6]" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-[13.5px] leading-[1.48] text-white/78">
                  Pricing depends solely on the audit findings and confirmed project requirements—no
                  fixed redesign packages.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateRequest(TOTAL_PAGES)}
                  className="px-5 py-3 bg-[#62C900] text-[#092653] font-display text-[12px] font-extrabold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  Request Audit
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );

      /* PAGE 16 — SUBSCRIPTION ADD-ONS */
      case 16: {
        const categories = ['Technical Support', 'Website Management', 'Marketing Services'] as const;
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Optional Monthly Extensions
                </p>
                <h1 className="mt-2 font-display text-[30px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  ADDITIONAL SUPPORT
                  <br />
                  WHEN YOUR BUSINESS
                  <br />
                  NEEDS IT.
                </h1>
                <p className="mt-3 text-[14.5px] leading-[1.55] text-[#475569]">
                  Extend your selected website subscription with optional technical and management
                  services.
                </p>
              </div>

              <div className="space-y-4">
                {categories.map((cat, idx) => {
                  const rows = SUBSCRIPTION_ADDONS.filter((item) => item.category === cat);
                  return (
                    <div
                      key={cat}
                      className={`p-5 border ${
                        idx === 1
                          ? 'bg-[#092653] text-white border-[#092653]'
                          : 'bg-[#F7F9F5] text-[#092653] border-[#092653]/12'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b pb-2 mb-3 border-current/15">
                        <h2 className="font-display text-[12.5px] font-bold uppercase tracking-[0.14em]">
                          {cat}
                        </h2>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                            idx === 1 ? 'text-[#8BD93B]' : 'text-[#356D00]'
                          }`}
                        >
                          Monthly Price
                        </span>
                      </div>
                      <div className="space-y-3">
                        {rows.map((item) => (
                          <div
                            key={item.service}
                            className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-[14.5px]"
                          >
                            <span className={idx === 1 ? 'text-white/92 font-medium' : 'text-[#092653] font-medium'}>
                              {item.service}
                            </span>
                            <span
                              className={`font-mono text-[13px] font-semibold tabular-nums shrink-0 ${
                                idx === 1 ? 'text-[#8BD93B]' : 'text-[#356D00]'
                              }`}
                            >
                              {item.monthlyPrice}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t-2 border-[#62C900] pt-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#356D00]">
                  Important
                </span>
                <p className="text-[13.5px] font-medium text-[#092653] sm:text-right">
                  {SUBSCRIPTION_ADDON_NOTE}
                </p>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 17 — WHAT'S NOT INCLUDED */
      case 17:
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Understanding Your Package
                </p>
                <h1 className="mt-2 font-display text-[32px] sm:text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  CLEAR SCOPE.
                  <br />
                  NO UNEXPECTED
                  <br />
                  <span className="text-[#356D00]">SURPRISES.</span>
                </h1>
                <p className="mt-3 text-[14.5px] leading-[1.55] text-[#475569]">
                  Unless explicitly specified in the selected plan, the following services and
                  expenses are not included.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXCLUSION_GROUPS.map((group) => (
                  <div key={group.number} className="bg-white border border-[#092653]/12 p-5">
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#092653]/12">
                      <h2 className="font-display text-[14px] font-extrabold text-[#092653]">
                        {group.title}
                      </h2>
                      <span className="font-mono text-[12px] font-semibold text-[#62C900] tabular-nums">
                        {group.number}
                      </span>
                    </div>
                    <ul className="space-y-2 text-[14px] leading-[1.45] text-[#334155]">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#092653]/40 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-[#092653] text-white p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B] shrink-0">
                  Important Policy
                </span>
                <p className="text-[13.5px] font-medium text-white sm:text-right">{EXCLUSION_NOTE}</p>
              </div>
            </div>
          </div>
        );

      /* PAGE 18 — DEVELOPMENT PROCESS */
      case 18:
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  From Idea to Launch
                </p>
                <h1 className="mt-2 font-display text-[32px] sm:text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  YOUR WEBSITE JOURNEY.
                  <br />
                  <span className="text-[#356D00]">CLEARLY DEFINED.</span>
                </h1>
                <div className="mt-4 w-16 h-[3px] bg-[#62C900]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PROCESS_STAGES.map((stage, idx) => {
                  const isFinal = idx === 7;
                  return (
                    <div
                      key={stage.number}
                      className={`p-4.5 border flex flex-col justify-between ${
                        isFinal
                          ? 'bg-[#092653] text-white border-[#092653]'
                          : idx === 0 || idx === 6
                          ? 'bg-[#F7F9F5] text-[#092653] border-[#62C900]/55'
                          : 'bg-white text-[#092653] border-[#092653]/14'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`font-display text-[32px] font-extrabold leading-none tabular-nums ${
                            isFinal ? 'text-[#8BD93B]' : 'text-[#62C900]'
                          }`}
                        >
                          {stage.number}
                        </span>
                        {idx < 7 && (
                          <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#64748B]">
                            → 0{idx + 2}
                          </span>
                        )}
                      </div>
                      <div className="mt-3">
                        <h2 className="font-display text-[15px] font-extrabold tracking-[0.05em]">
                          {stage.title}
                        </h2>
                        <p
                          className={`mt-1 text-[14px] leading-[1.48] ${
                            isFinal ? 'text-white/80' : 'text-[#475569]'
                          }`}
                        >
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-[#092653]/14 pt-3.5">
                <div className="flex items-center gap-1.5 mb-2">
                  {PROCESS_STAGES.map((stage, i) => (
                    <div
                      key={stage.number}
                      className={`h-[5px] flex-1 ${
                        i < 3
                          ? 'bg-[#092653]'
                          : i < 6
                          ? 'bg-[#142D4E]'
                          : i === 6
                          ? 'bg-[#8BD93B]'
                          : 'bg-[#62C900]'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#5A6B82]">
                  <span>Plan &amp; Onboard</span>
                  <span>Design &amp; Engineer</span>
                  <span className="text-[#356D00] font-semibold">Launch &amp; Support</span>
                </div>
              </div>
            </div>
          </div>
        );

      /* PAGE 19 — COMMERCIAL TERMS (50 / 40 / 10) */
      case 19:
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  One-Time Development
                </p>
                <h1 className="mt-2 font-display text-[32px] sm:text-[36px] font-extrabold leading-[1.04] tracking-[-0.025em]">
                  PROJECT PAYMENT
                  <br />
                  <span className="text-[#356D00]">STRUCTURE.</span>
                </h1>
                <p className="mt-3 text-[14.5px] leading-[1.58] text-[#475569]">
                  A clear, milestone-driven payment structure aligns every stage of delivery from
                  project confirmation through production handover.
                </p>
              </div>

              <div>
                <div className="flex h-[52px] w-full overflow-hidden border border-[#092653]/15">
                  <div className="w-[50%] bg-[#092653] text-white flex items-center justify-between px-3">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#8BD93B]">
                      Phase 01
                    </span>
                    <span className="font-display text-[19px] font-extrabold tabular-nums">50%</span>
                  </div>
                  <div className="w-[40%] bg-[#142D4E] text-white flex items-center justify-between px-2.5 border-l-2 border-white">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/75 hidden sm:inline">
                      Phase 02
                    </span>
                    <span className="font-display text-[19px] font-extrabold tabular-nums ml-auto">40%</span>
                  </div>
                  <div className="w-[10%] min-w-[38px] bg-[#62C900] text-[#092653] flex items-center justify-center">
                    <span className="font-display text-[12px] font-extrabold tabular-nums">10%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 text-[9px] min-[380px]:text-[9.5px] font-mono uppercase tracking-[0.06em] text-[#5A6B82] mt-2">
                  <span>Confirmation</span>
                  <span className="text-center">Completion</span>
                  <span className="text-right">Handover</span>
                </div>
              </div>

              <div className="space-y-3">
                {PAYMENT_MILESTONES.map((item, idx) => (
                  <div
                    key={item.milestone}
                    className="bg-white border border-[#092653]/12 p-4.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-[11px] font-semibold text-[#356D00] pt-1 tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <h2 className="font-display text-[16px] font-extrabold text-[#092653]">
                          {item.milestone}
                        </h2>
                        <p className="mt-1 text-[14px] text-[#475569]">{item.detail}</p>
                      </div>
                    </div>
                    <span
                      className={`font-display text-[30px] font-extrabold tabular-nums leading-none shrink-0 ${
                        idx === 2 ? 'text-[#62C900]' : 'text-[#092653]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-[#092653] text-white p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
                  Additional Condition
                </span>
                <p className="text-[13.5px] text-white sm:text-right">{PAYMENT_MILESTONE_NOTE}</p>
              </div>
            </div>
          </div>
        );

      /* PAGE 20 — SUBSCRIPTION TERMS */
      case 20:
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Terms &amp; Conditions
                </p>
                <h1 className="mt-2 font-display text-[30px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  IMPORTANT SUBSCRIPTION
                  <br />
                  CONDITIONS.
                </h1>
              </div>

              <section className="border-t-2 border-[#092653] pt-3.5">
                <h2 className="font-display text-[14px] font-extrabold uppercase tracking-[0.1em] text-[#092653] mb-3">
                  01. What&apos;s Included?
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] leading-[1.48] text-[#334155]">
                  {SUBSCRIPTION_INCLUDED_TERMS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#62C900] shrink-0 mt-0.5 stroke-[2.6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-[#F7F9F5] border border-[#092653]/12 p-4.5">
                <h2 className="font-display text-[14px] font-extrabold uppercase tracking-[0.1em] text-[#092653] mb-2.5">
                  02. Subscription Duration
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px] text-[#334155]">
                  {SUBSCRIPTION_DURATION_TERMS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#62C900] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="border-t border-[#092653]/15 pt-3.5">
                <h2 className="font-display text-[14px] font-extrabold uppercase tracking-[0.1em] text-[#092653] mb-2.5">
                  03. Ownership and Cancellation
                </h2>
                <p className="text-[14px] font-semibold text-[#092653] mb-3 bg-[#62C900]/12 px-3.5 py-2.5">
                  {SUBSCRIPTION_OWNERSHIP_INTRO}
                </p>
                <ul className="space-y-2.5 text-[14px] leading-[1.5] text-[#334155]">
                  {SUBSCRIPTION_OWNERSHIP_TERMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#092653] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="text-[12.5px] text-[#5A6B82] border-t border-[#092653]/12 pt-3">
                Full terms are confirmed in the signed GenVibe Solutions service agreement prior to
                kickoff.
              </p>
            </div>
          </div>
        );

      /* PAGE 21 — SUBSCRIPTION PAYMENT / BILLING TERMS */
      case 21:
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Subscription Billing
                </p>
                <h1 className="mt-2 font-display text-[32px] sm:text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em]">
                  SIMPLE AND
                  <br />
                  <span className="text-[#356D00]">TRANSPARENT</span>
                  <br />
                  BILLING.
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5 bg-[#092653] text-white p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8BD93B]">
                    Step 01 · Once
                  </p>
                  <p className="font-display text-[19px] font-extrabold mt-1">Initial Setup Fee</p>
                  <p className="mt-2 text-[14px] text-white/78 leading-[1.48]">
                    Payable before website design and development begins.
                  </p>
                </div>
                <div className="sm:col-span-7 bg-[#62C900] text-[#092653] p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                    Step 02 · Recurring
                  </p>
                  <p className="font-display text-[19px] font-extrabold mt-1">Monthly Subscription</p>
                  <p className="mt-2 text-[14px] text-[#092653]/90 font-medium leading-[1.48]">
                    Begins according to the agreed billing schedule with a minimum 12-month
                    commitment.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#092653]/12 divide-y divide-[#092653]/10">
                {SUBSCRIPTION_BILLING_TERMS.map((term, idx) => (
                  <div key={term} className="px-4 py-3.5 flex items-start gap-3.5">
                    <span className="font-mono text-[11.5px] font-semibold text-[#356D00] pt-0.5 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-[14.5px] leading-[1.5] text-[#142D4E] font-medium">{term}</p>
                  </div>
                ))}
              </div>

              <p className="text-[12.5px] leading-[1.5] text-[#5A6B82] border-t border-[#092653]/14 pt-3">
                {BRAND_INFO.disclaimer}
              </p>
            </div>
          </div>
        );

      /* PAGE 22 — FAQs */
      case 22:
        return (
          <div className="bg-white text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div className="border-b-2 border-[#092653] pb-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                    Guidance
                  </p>
                  <h1 className="mt-1.5 font-display text-[30px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                    QUESTIONS BEFORE
                    <br />
                    YOU START
                  </h1>
                </div>
                <span className="font-display text-[44px] font-extrabold text-[#62C900] leading-none tabular-nums">
                  07
                </span>
              </div>

              <div className="divide-y divide-[#092653]/12">
                {FAQ_ITEMS.map((item, idx) => (
                  <div key={item.question} className="py-4 flex items-start gap-3.5">
                    <span className="font-mono text-[12px] font-semibold text-[#62C900] pt-0.5 tabular-nums shrink-0">
                      Q{idx + 1}
                    </span>
                    <div>
                      <h2 className="font-display text-[15.5px] font-bold text-[#092653] leading-snug">
                        {item.question}
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#475569]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#F7F9F5] border border-[#092653]/12 px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[#475569]">
                <span>Have another commercial question?</span>
                <span className="font-mono text-[12.5px] font-semibold text-[#092653]">
                  {BRAND_INFO.website}
                </span>
              </div>
            </div>
          </div>
        );

      /* PAGE 23 — SOLUTION FINDER */
      case 23: {
        const selected = findRecommendation(selectedRecId) ?? RECOMMENDATION_OPTIONS[0];
        return (
          <div className="bg-[#F7F9F5] text-[#092653] min-h-full">
            <div className="w-full max-w-2xl mx-auto px-5 py-6 space-y-5">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
                  Interactive Selector
                </p>
                <h1 className="mt-1.5 font-display text-[30px] sm:text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                  FIND YOUR RIGHT
                  <br />
                  <span className="text-[#356D00]">SOLUTION</span>
                </h1>
                <p className="mt-2 text-[14.5px] text-[#475569]">
                  Select your business requirement to see the recommended GenVibe package.
                </p>
              </div>

              <div className="space-y-2" role="radiogroup" aria-label="Select your business requirement">
                {RECOMMENDATION_OPTIONS.map((opt) => {
                  const active = opt.id === selected.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedRecId(opt.id)}
                      className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        active
                          ? 'bg-[#092653] text-white border-[#092653]'
                          : 'bg-white text-[#092653] border-[#092653]/14'
                      }`}
                    >
                      <span className="text-[14px] font-medium leading-snug">
                        &ldquo;{opt.requirement}&rdquo;
                      </span>
                      <span
                        className={`w-3 h-3 shrink-0 ${
                          active ? 'bg-[#62C900]' : 'border border-[#092653]/30'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#092653] text-white p-5 border-t-4 border-[#62C900] space-y-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8BD93B]">
                    Recommended · {selected.modelType}
                  </p>
                  <h2 className="mt-1 font-display text-[22px] font-extrabold leading-tight text-white">
                    {selected.recommended}
                  </h2>
                  <p className="mt-1.5 font-mono text-[13px] text-white/85 tabular-nums">
                    {selected.priceSummary}
                  </p>
                  <p className="font-mono text-[12px] text-[#8BD93B] tabular-nums mt-0.5">
                    {selected.internationalSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateRequest(selected.targetPage)}
                  className="px-4 py-2.5 bg-[#62C900] text-[#092653] font-display text-[12px] font-extrabold uppercase tracking-[0.08em] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Page {String(selected.targetPage).padStart(2, '0')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      }

      /* PAGE 24 — FINAL BACK COVER */
      case 24:
      default:
        return (
          <div className="bg-[#092653] text-white min-h-full flex flex-col">
            <div className="h-[10px] w-full flex shrink-0">
              <div className="w-[24%] bg-[#62C900]" />
              <div className="w-[8%] bg-[#8BD93B]" />
              <div className="w-[68%] bg-[#142D4E]" />
            </div>

            <div className="w-full max-w-2xl mx-auto px-5 pt-8 pb-6 space-y-6">
              <LogoMark plate size="md" />
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8BD93B]">
                  Let&apos;s Build Your Online Presence
                </p>
                <h1 className="mt-3 font-display text-[32px] min-[400px]:text-[36px] sm:text-[42px] font-extrabold leading-[1.03] tracking-[-0.03em]">
                  YOUR NEXT
                  <br />
                  DIGITAL
                  <br />
                  OPPORTUNITY
                  <br />
                  <span className="text-[#8BD93B]">STARTS HERE.</span>
                </h1>
                <div className="mt-5 w-16 h-[3px] bg-[#62C900]" />
                <p className="mt-4 text-[15px] leading-[1.6] text-white/82">
                  Whether you need a professional business website, a fully functional online store
                  or a custom digital application, GenVibe Solutions can help you find the right
                  solution.
                </p>
              </div>
            </div>

            <StudioPhoto
              src={PHOTOS.backCover}
              alt="Minimalist architectural deep navy studio wall illuminated by soft twilight light with a botanical green leaf silhouette"
              className="w-full aspect-[16/10]"
              imgClassName="object-[center_55%]"
              darkSurface
              vignetteTop
              vignetteBottom
            />

            <div className="px-5 py-7 border-t border-white/15 mt-auto">
              <div className="w-full max-w-2xl mx-auto space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-[18px] font-extrabold tracking-[0.14em] uppercase text-white">
                      {BRAND_INFO.name}
                    </p>
                    <p className="font-mono text-[14px] text-[#8BD93B] mt-1">
                      {BRAND_INFO.website}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-display text-[12px] font-bold tracking-[0.2em] uppercase text-[#8BD93B]">
                      {BRAND_INFO.mantra}
                    </p>
                    <p className="font-mono text-[10.5px] text-white/70 mt-1">
                      {BRAND_INFO.market}
                    </p>
                  </div>
                </div>
                <p className="pt-3.5 border-t border-white/12 font-mono text-[11px] tracking-[0.08em] text-white/78 flex flex-wrap gap-x-2 gap-y-1">
                  {BRAND_INFO.serviceCategories.map((cat, idx) => (
                    <span key={cat} className="whitespace-nowrap">
                      {cat}
                      {idx < BRAND_INFO.serviceCategories.length - 1 ? '  |' : ''}
                    </span>
                  ))}
                </p>
                <p className="text-[11.5px] leading-[1.52] text-white/65">
                  {BRAND_INFO.disclaimer}
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      ref={scrollRef}
      data-testid="mobile-read-view"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="w-full h-full overflow-y-auto overflow-x-hidden bg-white touch-pan-y gv-scroll-thin"
    >
      {renderPage()}

      <div className="w-full max-w-2xl mx-auto px-5 py-4 border-t border-[#092653]/10 flex items-center justify-between text-[11px] font-mono text-[#5A6B82] bg-white">
        <span>
          Page {padPageNumber(pageNumber)} of {TOTAL_PAGES}
        </span>
        <span>Swipe left / right</span>
      </div>
    </div>
  );
};
