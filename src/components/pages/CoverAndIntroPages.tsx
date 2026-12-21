import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, DEVELOPMENT_PACKAGES } from '../../data/catalogue';
import { LogoMark, PageCanvas } from './PageShell';

interface NavProps {
  onNavigate?: (pageNumber: number) => void;
  interactive?: boolean;
}

import COVER_HERO_SRC from '../../assets/images/genvibe_cover_hero_1797687759455.webp';

/**
 * PAGE 01 — FRONT COVER
 * Refined, realistic luxury corporate publication cover featuring studio photography,
 * clean editorial whitespace, and the official GenVibe Solutions logo.
 */
export const Page01Cover: React.FC = () => {
  const [heroError, setHeroError] = useState(false);

  return (
    <PageCanvas pageNumber={1} showRunningChrome={false} className="bg-white">
      <div className="h-full w-full flex flex-col justify-between">
        {/* Top subtle accent rule */}
        <div className="h-[5px] w-full flex shrink-0">
          <div className="w-[78%] bg-[#092653]" />
          <div className="w-[22%] bg-[#62C900]" />
        </div>

        {/* Masthead Zone */}
        <div className="px-11 pt-6 pb-4 flex flex-col gap-4">
          {/* Logo & Edition line */}
          <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-[#092653]/12">
            <div className="inline-flex items-center shrink-0">
              <img
                src={BRAND_INFO.logoPath}
                alt="GenVibe Solutions official logo"
                referrerPolicy="no-referrer"
                className="h-[78px] w-auto object-contain block mix-blend-multiply"
              />
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#092653] font-semibold">
                {BRAND_INFO.edition.split('|')[1]?.trim() ?? '2026–2027'}
              </p>
              <p className="font-display text-[9.5px] tracking-[0.18em] uppercase text-[#5A6B82] mt-1">
                {BRAND_INFO.market}
              </p>
            </div>
          </div>

          {/* Editorial Title Block */}
          <div>
            <p className="font-display text-[24px] font-extrabold tracking-[0.06em] uppercase leading-[1.1] mb-2">
              <span className="text-[#092653]">GenVibe </span>
              <span className="text-[#356D00]">Solutions</span>
            </p>
            <h1 className="font-display text-[44px] font-extrabold leading-[0.99] tracking-[-0.03em] text-[#092653]">
              Website Design
              <br />
              <span className="text-[#62C900]">&amp;</span> Development
            </h1>

            <p className="mt-3.5 font-display text-[15.5px] font-semibold leading-[1.35] text-[#142D4E]">
              Your Business. Your Digital Presence. Your Next Opportunity.
            </p>

            <p className="mt-2 text-[12.5px] leading-[1.55] text-[#475569] max-w-[495px]">
              Professional websites, online stores and custom digital solutions designed to help
              businesses establish, operate and expand their online presence.
            </p>
          </div>
        </div>

        {/* Full-bleed Realistic Studio Photography Hero */}
        <div className="relative w-full flex-1 min-h-[328px] max-h-[360px] bg-[#F7F9F5] overflow-hidden border-y border-[#092653]/10">
          {!heroError ? (
            <img
              src={COVER_HERO_SRC}
              decoding="async"
              fetchPriority="high"
              alt="Minimalist architectural design studio desk with sleek display showing a clean navy and green digital interface"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full h-full object-cover object-[center_52%] block"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#F7F9F5] via-white to-[#092653]/10 flex items-center justify-center">
              <p className="font-display text-[14px] font-bold tracking-[0.18em] uppercase text-[#092653]/45">
                {BRAND_INFO.name}
              </p>
            </div>
          )}
          {/* Subtle bottom vignette for seamless integration with navy footer */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#092653]/18 to-transparent pointer-events-none" />
        </div>

        {/* Refined Deep Navy Colophon Footer */}
        <div className="bg-[#092653] text-white px-11 py-5.5 flex items-end justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#8BD93B]">
              Official Publication
            </p>
            <p className="font-display text-[14px] font-bold tracking-[0.04em] uppercase mt-1 leading-[1.25] whitespace-nowrap">
              {BRAND_INFO.catalogueTitle}
            </p>
            <p className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-white/75 mt-1 whitespace-nowrap">
              {BRAND_INFO.edition}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-[11px] font-bold tracking-[0.16em] uppercase text-[#8BD93B] whitespace-nowrap">
              {BRAND_INFO.mantra}
            </p>
            <p className="font-mono text-[9px] text-white/70 mt-1 whitespace-nowrap">
              {BRAND_INFO.market}
            </p>
          </div>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 02 — INTRODUCING GENVIBE WEBSITE SOLUTIONS
 */
export const Page02Intro: React.FC<NavProps> = ({ onNavigate, interactive = true }) => (
  <PageCanvas pageNumber={2} sectionLabel="INTRODUCTION" className="bg-[#F7F9F5]">
    <div className="px-10 py-4 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00] pt-2">
            Welcome to GenVibe
          </p>
          <LogoMark size="sm" />
        </div>

        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
          A BETTER WEBSITE STARTS WITH THE RIGHT APPROACH.
        </h2>

        <div className="mt-3.5 w-14 h-[3px] bg-[#62C900]" />

        <div className="mt-3.5 space-y-2.5 text-[13px] leading-[1.56] text-[#334155]">
          <p>
            Your website is often the first interaction customers have with your business.
          </p>
          <p>
            GenVibe Solutions provides professional website design, development, e-commerce and
            custom application services to help businesses establish a strong digital presence.
          </p>
        </div>

        <p className="mt-4 font-display text-[12px] font-bold uppercase tracking-[0.11em] text-[#092653]">
          We offer two flexible ways to build your online presence:
        </p>
      </div>

      {/* Two large editorial visual sections distinguishing the two models */}
      <div className="grid grid-cols-1 gap-3.5 my-2">
        {/* 01 — One-Time */}
        <div className="bg-white border border-[#092653]/12 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between gap-4">
            <div className="pr-2">
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#356D00]">
                01 — PROJECT MODEL
              </p>
              <h3 className="mt-1 font-display text-[18px] font-extrabold text-[#092653] leading-tight">
                ONE-TIME WEBSITE DEVELOPMENT
              </h3>
              <p className="mt-2 text-[12.5px] leading-[1.5] text-[#475569]">
                Purchase your website through a project-based development arrangement.
              </p>
              {interactive && onNavigate ? (
                <button
                  type="button"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onNavigate(3)}
                  className="mt-3 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#092653] border-b-2 border-[#62C900] pb-0.5 cursor-pointer hover:text-[#356D00] transition-colors"
                >
                  Explore Packages <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="mt-3 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#092653] border-b-2 border-[#62C900] pb-0.5">
                  Explore Packages
                </span>
              )}
            </div>
            <div className="mobile-model-badge w-[92px] h-[92px] shrink-0 bg-[#092653] p-3.5 flex flex-col justify-between text-white">
              <span className="font-mono text-[9.5px] text-[#8BD93B]">OWN</span>
              <div>
                <div className="h-[3px] w-full bg-[#62C900] mb-1.5" />
                <span className="font-display text-[9.5px] font-bold uppercase tracking-[0.08em] leading-tight block">
                  Project Handover
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 02 — Subscription */}
        <div className="bg-[#092653] text-white p-5 relative overflow-hidden">
          <div className="flex items-center justify-between gap-4">
            <div className="pr-2">
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8BD93B]">
                02 — MANAGED MODEL
              </p>
              <h3 className="mt-1 font-display text-[18px] font-extrabold text-white leading-tight">
                WEBSITE SUBSCRIPTION PLANS
              </h3>
              <p className="mt-2 text-[12.5px] leading-[1.5] text-white/80">
                Launch a professional managed website through predictable monthly payments.
              </p>
              {interactive && onNavigate ? (
                <button
                  type="button"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onNavigate(8)}
                  className="mt-3 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#8BD93B] border-b-2 border-[#62C900] pb-0.5 cursor-pointer hover:text-white transition-colors"
                >
                  Explore Subscriptions <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="mt-3 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#8BD93B] border-b-2 border-[#62C900] pb-0.5">
                  Explore Subscriptions
                </span>
              )}
            </div>
            <div className="mobile-model-badge w-[92px] h-[92px] shrink-0 bg-[#142D4E] border border-white/15 p-3.5 flex flex-col justify-between">
              <span className="font-mono text-[9.5px] text-[#8BD93B]">MONTHLY</span>
              <div>
                <div className="flex gap-1 mb-1.5">
                  <span className="h-[12px] w-2 bg-[#62C900]" />
                  <span className="h-[12px] w-2 bg-[#8BD93B]" />
                  <span className="h-[12px] w-2 bg-white/40" />
                  <span className="h-[12px] w-2 bg-white/25" />
                </div>
                <span className="font-display text-[9.5px] font-bold uppercase tracking-[0.06em] leading-tight block text-white">
                  Fully Managed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Distinction summary */}
      <div className="border-t border-[#092653]/15 pt-3 pb-1">
        <p className="text-[12px] leading-[1.5] text-[#475569]">
          One-time development gives customers a separately scoped website project, while
          subscriptions provide an ongoing managed website service.
        </p>
        <p className="mt-1.5 font-display text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#092653]">
          {BRAND_INFO.tagline}
        </p>
      </div>
    </div>
  </PageCanvas>
);

const SUMMARY_NAMES: Record<string, string> = {
  starter: 'Starter Website',
  professional: 'Professional Website',
  ecommerce: 'E-Commerce Website',
  custom: 'Custom Web Application',
};

/**
 * PAGE 03 — ONE-TIME DEVELOPMENT OVERVIEW
 */
export const Page03OneTimeOverview: React.FC<NavProps> = ({ onNavigate, interactive = true }) => (
  <PageCanvas pageNumber={3} sectionLabel="ONE-TIME DEVELOPMENT" className="bg-white">
    <div className="px-10 py-5 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#356D00]">
            Part 01 · Project Ownership
          </p>
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#092653]">
            4 Packages
          </span>
        </div>

        <h2 className="mt-2.5 font-display text-[35px] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#092653]">
          BUILD IT ONCE.
          <br />
          <span className="text-[#356D00]">OWN YOUR WEBSITE.</span>
        </h2>

        <p className="mt-3 text-[13.5px] leading-[1.5] text-[#475569] max-w-[490px]">
          For businesses that prefer a project-based investment in website design and development.
        </p>
      </div>

      {/* Four distinct editorial package blocks (renders div when non-interactive to avoid nested buttons in thumbnails) */}
      <div className="space-y-3 my-2">
        {DEVELOPMENT_PACKAGES.map((pkg, index) => {
          const isFeaturedDark = index === 3;
          const cardClass = `w-full text-left p-4 transition-colors flex items-center justify-between gap-4 border ${
            isFeaturedDark
              ? 'bg-[#092653] text-white border-[#092653]'
              : index === 2
              ? 'bg-[#F7F9F5] text-[#092653] border-[#62C900]/45'
              : 'bg-white text-[#092653] border-[#092653]/14'
          } ${interactive ? 'cursor-pointer hover:opacity-95' : ''}`;

          const content = (
            <>
              <div className="flex items-start gap-4 min-w-0">
                <span
                  className={`font-display text-[28px] font-extrabold leading-none tabular-nums shrink-0 ${
                    isFeaturedDark ? 'text-[#8BD93B]' : 'text-[#62C900]'
                  }`}
                >
                  {pkg.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-extrabold tracking-[0.02em] leading-tight">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1 text-[11.5px] leading-[1.4] line-clamp-2 ${
                      isFeaturedDark ? 'text-white/72' : 'text-[#5A6B82]'
                    }`}
                  >
                    {pkg.bestFor}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 pl-2">
                <p
                  className={`font-mono text-[13px] font-semibold tabular-nums whitespace-nowrap ${
                    isFeaturedDark ? 'text-[#8BD93B]' : 'text-[#092653]'
                  }`}
                >
                  {pkg.sriLankaPrice}
                </p>
                <p
                  className={`font-mono text-[11px] tabular-nums whitespace-nowrap mt-0.5 ${
                    isFeaturedDark ? 'text-white/75' : 'text-[#356D00]'
                  }`}
                >
                  {pkg.internationalPrice}
                </p>
                <span
                  className={`mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                    isFeaturedDark ? 'text-white/65' : 'text-[#5A6B82]'
                  }`}
                >
                  Page 0{pkg.pageNumber} <ArrowRight className="w-2.5 h-2.5" />
                </span>
              </div>
            </>
          );

          if (!interactive || !onNavigate) {
            return (
              <div key={pkg.id} className={cardClass}>
                {content}
              </div>
            );
          }

          return (
            <button
              key={pkg.id}
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => onNavigate(pkg.pageNumber)}
              className={cardClass}
            >
              {content}
            </button>
          );
        })}
      </div>

      {/* Clean commercial pricing summary table */}
      <div className="border-t-2 border-[#092653] pt-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.12em] text-[#5A6B82] mb-1.5">
          <span>Summary Rate Table</span>
          <span>Sri Lanka · International</span>
        </div>
        <table className="w-full text-[11.5px] border-collapse">
          <tbody>
            {DEVELOPMENT_PACKAGES.map((pkg) => (
              <tr key={pkg.id} className="border-b border-[#092653]/10 last:border-b-0">
                <td className="py-1.5 font-semibold text-[#092653]">
                  {SUMMARY_NAMES[pkg.id] ?? pkg.name}
                </td>
                <td className="py-1.5 text-right font-mono tabular-nums text-[#092653] whitespace-nowrap">
                  {pkg.sriLankaPrice}
                </td>
                <td className="py-1.5 text-right font-mono tabular-nums text-[#475569] w-[128px] whitespace-nowrap">
                  {pkg.internationalPrice}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </PageCanvas>
);
