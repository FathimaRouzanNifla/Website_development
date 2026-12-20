import React from 'react';
import { Check, Minus } from 'lucide-react';
import {
  COMPARISON_NOTE,
  CUSTOM_APP_QUOTE_NOTE,
  SUBSCRIPTION_COMPARISON,
  SUBSCRIPTION_PLANS,
} from '../../data/catalogue';
import { PageCanvas, StudioPhoto } from './PageShell';

import SUB_STARTER_PHOTO from '../../assets/images/genvibe_sub_starter_1797688141521.webp';
import SUB_BUSINESS_PHOTO from '../../assets/images/genvibe_sub_business_1797688140989.webp';
import SUB_STORE_PHOTO from '../../assets/images/genvibe_sub_store_1797688143403.webp';

const SUB_HIGHLIGHTS = [
  'Predictable monthly payments.',
  'Managed hosting.',
  'SSL configuration.',
  'Website maintenance.',
  'Security updates.',
  'Regular backups.',
  'Technical support.',
];

/**
 * PAGE 08 — SUBSCRIPTION INTRODUCTION
 */
export const Page08SubscriptionIntro: React.FC = () => (
  <PageCanvas pageNumber={8} sectionLabel="WEBSITE SUBSCRIPTIONS" className="bg-[#F7F9F5]">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          Part 02 · Managed Monthly Model
        </p>
        <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#092653]">
          YOUR WEBSITE.
          <br />
          WITHOUT THE LARGE
          <br />
          <span className="text-[#356D00]">UPFRONT COST.</span>
        </h2>

        <div className="mt-4 w-16 h-[3px] bg-[#62C900]" />

        <p className="mt-4 text-[14px] leading-[1.6] text-[#334155]">
          Launch your professional website through a predictable monthly subscription. GenVibe
          manages the technical side while you focus on your business.
        </p>
      </div>

      {/* Visual Comparison: Traditional Upfront vs Managed Subscription */}
      <div className="grid grid-cols-2 gap-4 my-2">
        <div className="bg-white border border-[#092653]/14 p-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#5A6B82]">
              Model 01
            </p>
            <h3 className="mt-1 font-display text-[15px] font-extrabold text-[#092653]">
              Traditional Development
            </h3>
            <p className="mt-2 text-[11.5px] leading-[1.5] text-[#5A6B82]">
              Large upfront project investment with separate hosting, updates and ongoing technical
              management.
            </p>
          </div>
          {/* Visual bar representing upfront spike */}
          <div className="mt-5 flex items-end gap-1.5 h-[54px] border-b border-[#092653]/18 pb-1">
            <div className="w-7 h-[50px] bg-[#092653]" />
            <div className="w-5 h-[8px] bg-[#092653]/20" />
            <div className="w-5 h-[14px] bg-[#092653]/20" />
            <div className="w-5 h-[6px] bg-[#092653]/20" />
            <div className="w-5 h-[18px] bg-[#092653]/20" />
            <div className="w-5 h-[8px] bg-[#092653]/20" />
          </div>
          <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#5A6B82]">
            High initial outlay
          </p>
        </div>

        <div className="bg-[#092653] text-white p-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#8BD93B]">
              Model 02
            </p>
            <h3 className="mt-1 font-display text-[15px] font-extrabold text-white">
              Managed Subscription
            </h3>
            <p className="mt-2 text-[11.5px] leading-[1.5] text-white/75">
              Smaller setup fee followed by predictable monthly payments covering hosting, security
              and support.
            </p>
          </div>
          {/* Visual bar representing predictable rhythm */}
          <div className="mt-5 flex items-end gap-1.5 h-[54px] border-b border-white/20 pb-1">
            <div className="w-7 h-[28px] bg-[#8BD93B]" />
            <div className="w-5 h-[16px] bg-[#62C900]" />
            <div className="w-5 h-[16px] bg-[#62C900]" />
            <div className="w-5 h-[16px] bg-[#62C900]" />
            <div className="w-5 h-[16px] bg-[#62C900]" />
            <div className="w-5 h-[16px] bg-[#62C900]" />
          </div>
          <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#8BD93B]">
            Predictable monthly rhythm
          </p>
        </div>
      </div>

      {/* Included highlights */}
      <div className="bg-white border border-[#092653]/12 p-5">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#092653] mb-3">
          Included in Every Managed Subscription
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
          {SUB_HIGHLIGHTS.map((item) => (
            <div key={item} className="flex items-center gap-2 text-[12.5px] text-[#334155]">
              <Check className="w-4 h-4 text-[#62C900] shrink-0 stroke-[2.6]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom explanation note */}
      <div className="border-t-2 border-[#62C900] pt-3.5">
        <p className="text-[12.5px] leading-[1.55] text-[#092653] font-medium">
          Each subscription includes an initial setup fee and a monthly subscription according to
          the selected plan.
        </p>
      </div>
    </div>
  </PageCanvas>
);

/**
 * PAGE 09 — PLAN A: STARTER SUBSCRIPTION POSTER
 */
export const Page09StarterSubscription: React.FC = () => {
  const plan = SUBSCRIPTION_PLANS[0];
  return (
    <PageCanvas pageNumber={9} sectionLabel="PLAN A · STARTER" className="bg-white">
      <div className="px-10 py-5 h-full flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-end justify-between border-b border-[#092653]/12 pb-3">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
              {plan.planCode} · Website Subscription
            </p>
            <h2 className="mt-1 font-display text-[36px] font-extrabold leading-none tracking-[-0.03em] text-[#092653]">
              {plan.name}
            </h2>
          </div>
          <p className="text-right text-[11.5px] text-[#5A6B82] max-w-[200px] leading-snug">
            {plan.idealFor}
          </p>
        </div>

        {/* Hero Monthly Price Focal Point */}
        <div className="py-4 px-6 bg-[#F7F9F5] border border-[#092653]/12 flex items-center justify-between gap-4 my-1.5">
          <div>
            <p className="font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#356D00]">
              Monthly Subscription
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-display text-[44px] font-extrabold leading-none tracking-[-0.035em] text-[#092653] tabular-nums">
                {plan.monthlyLkr}
              </span>
              <span className="font-mono text-[12px] font-semibold text-[#5A6B82] uppercase">
                / MONTH
              </span>
            </div>
          </div>
          <div className="text-right border-l border-[#092653]/15 pl-5 shrink-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5A6B82]">
              International
            </p>
            <p className="font-display text-[22px] font-extrabold text-[#356D00] tabular-nums leading-tight mt-0.5">
              {plan.monthlyUsd}
              <span className="text-[11px] font-mono text-[#5A6B82] font-normal"> / MO</span>
            </p>
            <p className="mt-1.5 font-mono text-[10px] text-[#092653] font-semibold">
              Setup: {plan.setupLkr} / {plan.setupUsd}
            </p>
          </div>
        </div>

        {/* Realistic small business workspace photograph */}
        <StudioPhoto
          src={SUB_STARTER_PHOTO}
          alt="Sunlit stone desk with coffee cup, olive sprig, and laptop showing a clean minimalist business website"
          className="h-[140px] w-full border border-[#092653]/10"
          imgClassName="object-[center_48%]"
        />

        {/* Included features (13 exact items) */}
        <div className="mt-2 pt-2.5 border-t border-[#092653]/12">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-2">
            Included features
          </p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5">
            {plan.features.map((feat) => (
              <li
                key={feat}
                className={`flex items-start gap-2 text-[11.8px] leading-[1.35] text-[#334155] ${
                  feat.includes('30 minutes') ? 'col-span-2 font-semibold text-[#092653] pt-1 border-t border-[#092653]/10 mt-0.5' : ''
                }`}
              >
                <Check className="w-3.5 h-3.5 text-[#62C900] shrink-0 mt-0.5 stroke-[2.7]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Important note */}
        <div className="mt-2.5 bg-[#F7F9F5] border border-[#092653]/14 px-4.5 py-2.5 flex items-center justify-between gap-4">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
            Important
          </span>
          <p className="text-[11.5px] font-medium text-[#092653] text-right">
            {CUSTOM_APP_QUOTE_NOTE}
          </p>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 10 — PLAN B: BUSINESS SUBSCRIPTION POSTER
 */
export const Page10BusinessSubscription: React.FC = () => {
  const plan = SUBSCRIPTION_PLANS[1];
  return (
    <PageCanvas pageNumber={10} sectionLabel="PLAN B · BUSINESS" className="bg-[#092653] text-white" darkSurface>
      <div className="px-10 py-5 h-full flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3.5">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8BD93B]">
              {plan.planCode} · Growth &amp; CMS
            </p>
            <h2 className="mt-1 font-display text-[38px] font-extrabold leading-none tracking-[-0.03em] text-white">
              {plan.name}
            </h2>
            <p className="mt-1.5 text-[12.5px] text-white/75">{plan.idealFor}</p>
          </div>
          <div className="bg-[#62C900] text-[#092653] px-4 py-2 text-center shrink-0">
            <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.16em]">
              Initial Setup
            </p>
            <p className="font-display text-[13px] font-extrabold tabular-nums mt-0.5 whitespace-nowrap">
              {plan.setupLkr}
            </p>
            <p className="font-mono text-[10px] font-semibold tabular-nums">{plan.setupUsd}</p>
          </div>
        </div>

        {/* Hero Monthly Price */}
        <div className="flex items-end justify-between py-1.5">
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#8BD93B]">
              Monthly Subscription
            </p>
            <div className="flex items-baseline gap-2.5 mt-1">
              <span className="font-display text-[48px] font-extrabold leading-none tracking-[-0.035em] text-white tabular-nums">
                {plan.monthlyLkr}
              </span>
              <span className="font-mono text-[12px] text-white/65 uppercase">/ MONTH</span>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/60">
              International
            </p>
            <p className="font-display text-[26px] font-extrabold text-[#8BD93B] tabular-nums leading-none mt-1">
              {plan.monthlyUsd}
              <span className="font-mono text-[11px] font-normal text-white/65"> / MONTH</span>
            </p>
          </div>
        </div>

        {/* Realistic executive analytics & CMS desk photograph */}
        <StudioPhoto
          src={SUB_BUSINESS_PHOTO}
          alt="Executive dark navy desk with laptop displaying growth charts and a clean business dashboard"
          className="h-[138px] w-full border border-white/15"
          imgClassName="object-[center_48%]"
          darkSurface
        />

        {/* Features List */}
        <div className="mt-2 pt-2.5 border-t border-white/15">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#8BD93B] mb-2">
            {plan.inheritsFrom}
          </p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2 text-[11.8px] leading-[1.35] text-white/90">
                <Check className="w-3.5 h-3.5 text-[#8BD93B] shrink-0 mt-0.5 stroke-[2.6]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Important note */}
        <div className="mt-2.5 bg-[#142D4E] border border-[#8BD93B]/35 px-4.5 py-2.5 flex items-center justify-between gap-4">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
            Important
          </span>
          <p className="text-[11.5px] text-white/95 text-right">{CUSTOM_APP_QUOTE_NOTE}</p>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 11 — PLAN C: ONLINE STORE SUBSCRIPTION POSTER
 */
export const Page11OnlineStoreSubscription: React.FC = () => {
  const plan = SUBSCRIPTION_PLANS[2];
  return (
    <PageCanvas pageNumber={11} sectionLabel="PLAN C · ONLINE STORE" className="bg-[#F7F9F5]">
      <div className="px-10 py-5 h-full flex flex-col justify-between">
        {/* Top Green Accent Poster Header */}
        <div className="bg-[#092653] text-white p-5 flex items-end justify-between gap-4 border-b-4 border-[#62C900]">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8BD93B]">
              {plan.planCode} · Managed E-Commerce
            </p>
            <h2 className="mt-1.5 font-display text-[33px] font-extrabold leading-[1.02] tracking-[-0.025em]">
              {plan.name}
            </h2>
            <p className="mt-1.5 text-[12px] text-white/75">{plan.idealFor}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-[32px] font-extrabold leading-none text-[#8BD93B] tabular-nums whitespace-nowrap">
              {plan.monthlyLkr}
            </p>
            <p className="font-mono text-[10px] text-white/70 uppercase tracking-[0.12em] mt-1">
              / MONTH · {plan.monthlyUsd} / MO
            </p>
            <p className="font-mono text-[10px] text-white/90 mt-2 bg-[#142D4E] px-2.5 py-1 inline-block">
              Setup: {plan.setupLkr} / {plan.setupUsd}
            </p>
          </div>
        </div>

        {/* Realistic online store fulfillment desk photograph */}
        <StudioPhoto
          src={SUB_STORE_PHOTO}
          alt="Minimalist fulfillment desk with matte white and navy retail boxes, tablet, and smartphone showing order analytics"
          className="my-1.5 h-[142px] w-full border border-[#092653]/12"
          imgClassName="object-[center_52%]"
        />

        {/* Included Features */}
        <div className="bg-white border border-[#092653]/12 p-4.5">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#356D00] mb-2.5">
            {plan.inheritsFrom}
          </p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2 text-[11.8px] leading-[1.34] text-[#142D4E]">
                <span className="w-1.5 h-1.5 bg-[#62C900] mt-1.5 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Important notes */}
        <div className="border-t-2 border-[#092653] pt-2.5 flex items-start justify-between gap-4">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0 pt-0.5">
            Important
          </span>
          <div className="text-[11.2px] leading-[1.42] text-[#475569] text-right space-y-0.5">
            <p>{plan.importantNote}</p>
            <p className="font-semibold text-[#092653]">{CUSTOM_APP_QUOTE_NOTE}</p>
          </div>
        </div>
      </div>
    </PageCanvas>
  );
};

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
 * PAGE 12 — SUBSCRIPTION COMPARISON MATRIX
 */
export const Page12SubscriptionComparison: React.FC = () => (
  <PageCanvas pageNumber={12} sectionLabel="SUBSCRIPTION COMPARISON" className="bg-white">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          Side-by-Side Overview
        </p>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
          COMPARE YOUR
          <br />
          WEBSITE PLANS
        </h2>
        <p className="mt-2 text-[12.5px] text-[#5A6B82]">
          Review monthly inclusions across Starter, Business and Online Store subscriptions.
        </p>
      </div>

      {/* Editorial Comparison Table */}
      <div className="my-2 border-t-2 border-b-2 border-[#092653]">
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-[#092653] text-white">
              <th className="py-3 px-3 text-left font-display text-[11px] uppercase tracking-[0.12em]">
                Feature
              </th>
              <th className="py-3 px-2 text-center font-display text-[11px] uppercase tracking-[0.1em]">
                Starter
                <span className="block font-mono text-[9px] text-[#8BD93B] font-normal mt-0.5">
                  LKR 3,990
                </span>
              </th>
              <th className="py-3 px-2 text-center font-display text-[11px] uppercase tracking-[0.1em] bg-[#142D4E]">
                Business
                <span className="block font-mono text-[9px] text-[#8BD93B] font-normal mt-0.5">
                  LKR 6,990
                </span>
              </th>
              <th className="py-3 px-2 text-center font-display text-[11px] uppercase tracking-[0.1em]">
                Online Store
                <span className="block font-mono text-[9px] text-[#8BD93B] font-normal mt-0.5">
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
                <td className="py-2.5 px-3 font-medium text-[#092653]">{row.feature}</td>
                <td className="py-2.5 px-2 text-center">{renderComparisonCell(row.starter)}</td>
                <td className="py-2.5 px-2 text-center bg-[#092653]/[0.03]">
                  {renderComparisonCell(row.business)}
                </td>
                <td className="py-2.5 px-2 text-center">{renderComparisonCell(row.onlineStore)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rollover Notice */}
      <div className="bg-[#F7F9F5] border border-[#092653]/14 px-5 py-3.5 flex items-center justify-between gap-4">
        <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
          Important
        </span>
        <p className="text-[12px] font-medium text-[#092653] text-right">{COMPARISON_NOTE}</p>
      </div>
    </div>
  </PageCanvas>
);
