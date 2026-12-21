import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BRAND_INFO,
  FAQ_ITEMS,
  PAYMENT_MILESTONES,
  PAYMENT_MILESTONE_NOTE,
  RECOMMENDATION_OPTIONS,
  SUBSCRIPTION_BILLING_TERMS,
  SUBSCRIPTION_DURATION_TERMS,
  SUBSCRIPTION_INCLUDED_TERMS,
  SUBSCRIPTION_OWNERSHIP_INTRO,
  SUBSCRIPTION_OWNERSHIP_TERMS,
} from '../../data/catalogue';
import { findRecommendation } from '../../utils/flipbook';
import { LogoMark, PageCanvas, StudioPhoto } from './PageShell';

import BACK_COVER_PHOTO from '../../assets/images/genvibe_back_cover_1797688141881.webp';

/**
 * PAGE 17 — ONE-TIME DEVELOPMENT PAYMENT TERMS
 */
export const Page17PaymentTerms: React.FC = () => (
  <PageCanvas pageNumber={17} sectionLabel="COMMERCIAL TERMS" className="bg-[#F7F9F5]">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          One-Time Development
        </p>
        <h2 className="mt-2 font-display text-[36px] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#092653]">
          PROJECT PAYMENT
          <br />
          <span className="text-[#356D00]">STRUCTURE.</span>
        </h2>
        <p className="mt-3 text-[13.5px] leading-[1.58] text-[#475569]">
          A clear, milestone-driven payment structure aligns every stage of delivery from project
          confirmation through production handover.
        </p>
      </div>

      {/* Visual Proportional Split Bar (milestone cards replace it in mobile reading mode) */}
      <div className="mobile-print-chart my-3">
        <div className="flex h-[54px] w-full overflow-hidden border border-[#092653]/15">
          <div className="w-[50%] bg-[#092653] text-white flex items-center justify-between px-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8BD93B]">
              Phase 01
            </span>
            <span className="font-display text-[22px] font-extrabold tabular-nums">50%</span>
          </div>
          <div className="w-[40%] bg-[#142D4E] text-white flex items-center justify-between px-4 border-l-2 border-white">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
              Phase 02
            </span>
            <span className="font-display text-[22px] font-extrabold tabular-nums">40%</span>
          </div>
          <div className="w-[10%] bg-[#62C900] text-[#092653] flex items-center justify-center">
            <span className="font-display text-[13px] font-extrabold tabular-nums">10%</span>
          </div>
        </div>
        <div className="flex text-[9.5px] font-mono uppercase tracking-[0.1em] text-[#5A6B82] mt-2">
          <span className="w-[50%]">Confirmation</span>
          <span className="w-[40%] pl-1">Completion</span>
          <span className="w-[10%] text-right">Handover</span>
        </div>
      </div>

      {/* Editorial Milestone Table */}
      <div className="space-y-3">
        {PAYMENT_MILESTONES.map((item, idx) => (
          <div
            key={item.milestone}
            className="bg-white border border-[#092653]/12 p-5 flex items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <span className="font-mono text-[11px] font-semibold text-[#356D00] pt-1 tabular-nums">
                0{idx + 1}
              </span>
              <div>
                <h3 className="font-display text-[17px] font-extrabold text-[#092653]">
                  {item.milestone}
                </h3>
                <p className="mt-1 text-[12.5px] text-[#475569]">{item.detail}</p>
              </div>
            </div>
            <span
              className={`font-display text-[36px] font-extrabold tabular-nums leading-none shrink-0 ${
                idx === 2 ? 'text-[#62C900]' : 'text-[#092653]'
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Additional Condition */}
      <div className="bg-[#092653] text-white px-6 py-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
          Additional Condition
        </span>
        <p className="text-[12.5px] text-white text-right">{PAYMENT_MILESTONE_NOTE}</p>
      </div>
    </div>
  </PageCanvas>
);

/**
 * PAGE 18 — WEBSITE SUBSCRIPTION TERMS
 */
export const Page18SubscriptionTerms: React.FC = () => (
  <PageCanvas pageNumber={18} sectionLabel="SUBSCRIPTION TERMS" className="bg-white">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          Terms &amp; Conditions
        </p>
        <h2 className="mt-2 font-display text-[31px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
          IMPORTANT SUBSCRIPTION
          <br />
          CONDITIONS.
        </h2>
      </div>

      <div className="space-y-4 my-1">
        {/* 01 What's Included */}
        <section className="border-t-2 border-[#092653] pt-3">
          <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#092653] mb-2.5">
            01. What&apos;s Included?
          </h3>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-[11.5px] leading-[1.45] text-[#334155]">
            {SUBSCRIPTION_INCLUDED_TERMS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#62C900] shrink-0 mt-0.5 stroke-[2.6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 Duration */}
        <section className="bg-[#F7F9F5] border border-[#092653]/12 p-4">
          <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#092653] mb-2">
            02. Subscription Duration
          </h3>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-[12px] text-[#334155]">
            {SUBSCRIPTION_DURATION_TERMS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[#62C900] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 Ownership & Cancellation */}
        <section className="border-t border-[#092653]/15 pt-3">
          <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#092653] mb-2">
            03. Ownership and Cancellation
          </h3>
          <p className="text-[12.5px] font-semibold text-[#092653] mb-2.5 bg-[#62C900]/12 px-3.5 py-2">
            {SUBSCRIPTION_OWNERSHIP_INTRO}
          </p>
          <ul className="space-y-2 text-[11.5px] leading-[1.48] text-[#334155]">
            {SUBSCRIPTION_OWNERSHIP_TERMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 bg-[#092653] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="text-[10.5px] text-[#5A6B82] border-t border-[#092653]/12 pt-2.5">
        Full terms are confirmed in the signed GenVibe Solutions service agreement prior to kickoff.
      </p>
    </div>
  </PageCanvas>
);

/**
 * PAGE 19 — SUBSCRIPTION PAYMENT TERMS
 */
export const Page19BillingTerms: React.FC = () => (
  <PageCanvas pageNumber={19} sectionLabel="BILLING TERMS" className="bg-[#F7F9F5]">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          Subscription Billing
        </p>
        <h2 className="mt-2 font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#092653]">
          SIMPLE AND
          <br />
          <span className="text-[#356D00]">TRANSPARENT</span>
          <br />
          BILLING.
        </h2>
      </div>

      {/* Visual Distinction: Setup Fee vs Ongoing Monthly */}
      <div className="grid grid-cols-12 gap-3 my-2">
        <div className="col-span-5 bg-[#092653] text-white p-5">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8BD93B]">
            Step 01 · Once
          </p>
          <p className="font-display text-[19px] font-extrabold mt-1">Initial Setup Fee</p>
          <p className="mt-2 text-[11.5px] text-white/75 leading-[1.45]">
            Payable before website design and development begins.
          </p>
        </div>
        <div className="col-span-7 bg-[#62C900] text-[#092653] p-5">
          <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em]">
            Step 02 · Recurring
          </p>
          <p className="font-display text-[19px] font-extrabold mt-1">Monthly Subscription</p>
          <p className="mt-2 text-[11.5px] text-[#092653]/90 font-medium leading-[1.45]">
            Begins according to the agreed billing schedule with a minimum 12-month commitment.
          </p>
        </div>
      </div>

      {/* Numbered billing terms list */}
      <div className="bg-white border border-[#092653]/12 divide-y divide-[#092653]/10">
        {SUBSCRIPTION_BILLING_TERMS.map((term, idx) => (
          <div key={term} className="px-5 py-3.5 flex items-start gap-4">
            <span className="font-mono text-[11px] font-semibold text-[#356D00] pt-0.5 tabular-nums shrink-0">
              0{idx + 1}
            </span>
            <p className="text-[12.5px] leading-[1.48] text-[#142D4E] font-medium">{term}</p>
          </div>
        ))}
      </div>

      <p className="text-[10.5px] text-[#5A6B82] border-t border-[#092653]/14 pt-3">
        {BRAND_INFO.disclaimer}
      </p>
    </div>
  </PageCanvas>
);

/**
 * PAGE 20 — FREQUENTLY ASKED QUESTIONS
 */
export const Page20Faqs: React.FC = () => (
  <PageCanvas pageNumber={20} sectionLabel="FREQUENTLY ASKED QUESTIONS" className="bg-white">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div className="border-b-2 border-[#092653] pb-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
            Guidance
          </p>
          <h2 className="mt-1.5 font-display text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
            QUESTIONS BEFORE
            <br />
            YOU START
          </h2>
        </div>
        <span className="font-display text-[48px] font-extrabold text-[#62C900] leading-none tabular-nums">
          07
        </span>
      </div>

      {/* Editorial Q&A layout */}
      <div className="divide-y divide-[#092653]/12 flex-1 flex flex-col justify-center my-2">
        {FAQ_ITEMS.map((item, idx) => (
          <div key={item.question} className="py-3 grid grid-cols-12 gap-3 items-start">
            <span className="col-span-1 font-mono text-[11px] font-semibold text-[#62C900] pt-0.5 tabular-nums">
              Q{idx + 1}
            </span>
            <div className="col-span-11">
              <h3 className="font-display text-[13.5px] font-bold text-[#092653] leading-snug">
                {item.question}
              </h3>
              <p className="mt-1 text-[12px] leading-[1.52] text-[#475569]">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#F7F9F5] border border-[#092653]/12 px-5 py-3 flex items-center justify-between text-[11.5px] text-[#475569]">
        <span>Have another commercial question?</span>
        <span className="font-mono text-[10.5px] font-semibold text-[#092653]">
          {BRAND_INFO.website}
        </span>
      </div>
    </div>
  </PageCanvas>
);

interface FinderProps {
  onNavigate?: (pageNumber: number) => void;
  interactive?: boolean;
}

/**
 * PAGE 21 — INTERACTIVE RECOMMENDATION FINDER
 */
export const Page21FindSolution: React.FC<FinderProps> = ({
  onNavigate,
  interactive = true,
}) => {
  const [selectedId, setSelectedId] = useState<string>(RECOMMENDATION_OPTIONS[2].id);
  const selected = findRecommendation(selectedId) ?? RECOMMENDATION_OPTIONS[0];

  return (
    <PageCanvas pageNumber={21} sectionLabel="SOLUTION FINDER" className="bg-[#F7F9F5]">
      <div className="px-10 py-6 h-full flex flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
            Interactive Selector
          </p>
          <h2 className="mt-1.5 font-display text-[31px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
            FIND YOUR RIGHT
            <br />
            <span className="text-[#356D00]">SOLUTION</span>
          </h2>
          <p className="mt-2 text-[12px] text-[#475569]">
            Select your business requirement to see the recommended GenVibe package.
          </p>
        </div>

        {/* 8 Exact Business Requirement Options */}
        <div className="space-y-1.5 my-2" role={interactive ? 'radiogroup' : undefined} aria-label={interactive ? 'Select your business requirement' : undefined}>
          {RECOMMENDATION_OPTIONS.map((opt) => {
            const active = opt.id === selected.id;
            const rowClass = `w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-3 ${
              active
                ? 'bg-[#092653] text-white border-[#092653]'
                : 'bg-white text-[#092653] border-[#092653]/14 hover:bg-[#FFFFFF] hover:border-[#62C900]'
            } ${interactive ? 'cursor-pointer' : ''}`;

            const inner = (
              <>
                <span className="text-[12px] font-medium leading-snug">
                  &ldquo;{opt.requirement}&rdquo;
                </span>
                <span
                  className={`w-2.5 h-2.5 shrink-0 ${
                    active ? 'bg-[#62C900]' : 'border border-[#092653]/30'
                  }`}
                />
              </>
            );

            if (!interactive) {
              return (
                <div key={opt.id} className={rowClass}>
                  {inner}
                </div>
              );
            }

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId(opt.id);
                }}
                className={rowClass}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Dynamic Recommendation Output */}
        <div className="bg-[#092653] text-white p-5 border-t-4 border-[#62C900]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8BD93B]">
                Recommended · {selected.modelType}
              </p>
              <h3 className="mt-1 font-display text-[21px] font-extrabold leading-tight text-white">
                {selected.recommended}
              </h3>
              <p className="mt-1.5 font-mono text-[11.5px] text-white/85 tabular-nums">
                {selected.priceSummary}
              </p>
              <p className="font-mono text-[10.5px] text-[#8BD93B] tabular-nums mt-0.5">
                {selected.internationalSummary}
              </p>
            </div>
            {onNavigate && interactive && (
              <button
                type="button"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(selected.targetPage);
                }}
                className="px-4 py-2.5 bg-[#62C900] text-[#092653] font-display text-[11px] font-extrabold uppercase tracking-[0.08em] hover:bg-[#8BD93B] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
              >
                Page {String(selected.targetPage).padStart(2, '0')}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 22 — FINAL BACK COVER
 */
export const Page22BackCover: React.FC = () => (
  <PageCanvas pageNumber={22} showRunningChrome={false} className="bg-[#092653] text-white" darkSurface>
    {/* Top green band mirroring cover */}
    <div className="h-[10px] w-full flex">
      <div className="w-[24%] bg-[#62C900]" />
      <div className="w-[8%] bg-[#8BD93B]" />
      <div className="w-[68%] bg-[#142D4E]" />
    </div>

    <div className="h-[calc(100%-10px)] flex flex-col justify-between relative">
      <div className="px-11 pt-9 relative z-10">
        {/* Official Logo Plate on dark navy cover */}
        <LogoMark plate size="md" />

        <div className="mt-8">
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#8BD93B]">
            Let&apos;s Build Your Online Presence
          </p>
          <h2 className="mt-3.5 font-display text-[40px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
            YOUR NEXT
            <br />
            DIGITAL
            <br />
            OPPORTUNITY
            <br />
            <span className="text-[#8BD93B]">STARTS HERE.</span>
          </h2>

          <div className="mt-5 w-16 h-[3px] bg-[#62C900]" />

          <p className="mt-4 text-[14px] leading-[1.6] text-white/80 max-w-[460px]">
            Whether you need a professional business website, a fully functional online store or a
            custom digital application, GenVibe Solutions can help you find the right solution.
          </p>
        </div>
      </div>

      {/* Serene architectural closing photograph + contact colophon */}
      <div className="relative mt-auto">
        <StudioPhoto
          src={BACK_COVER_PHOTO}
          alt="Minimalist architectural deep navy studio wall illuminated by soft twilight light with a botanical green leaf silhouette"
          className="h-[168px] w-full"
          imgClassName="object-[center_55%]"
          darkSurface
          vignetteTop
          vignetteBottom
        />

        <div className="px-11 pb-8 pt-5 bg-[#092653] border-t border-white/15 relative z-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-display text-[17px] font-extrabold tracking-[0.14em] uppercase text-white">
                {BRAND_INFO.name}
              </p>
              <p className="font-mono text-[13px] text-[#8BD93B] mt-1">
                {BRAND_INFO.website}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-[12px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
                {BRAND_INFO.mantra}
              </p>
              <p className="font-mono text-[9.5px] text-white/65 mt-1">
                {BRAND_INFO.market}
              </p>
            </div>
          </div>

          <p className="mt-4 pt-3.5 border-t border-white/12 font-mono text-[10px] tracking-[0.12em] text-white/75">
            {BRAND_INFO.serviceCategories.join('  |  ')}
          </p>

          <p className="mt-3 text-[9.5px] leading-[1.48] text-white/60">
            {BRAND_INFO.disclaimer}
          </p>
        </div>
      </div>
    </div>
  </PageCanvas>
);
