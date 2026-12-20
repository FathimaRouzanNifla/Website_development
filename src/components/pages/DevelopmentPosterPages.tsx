import React from 'react';
import { Check } from 'lucide-react';
import { CUSTOM_APP_QUOTE_NOTE, DEVELOPMENT_PACKAGES } from '../../data/catalogue';
import { PageCanvas, StudioPhoto } from './PageShell';

import STARTER_PHOTO from '../../assets/images/genvibe_starter_site_1797688121008.webp';
import PROFESSIONAL_PHOTO from '../../assets/images/genvibe_professional_site_1797688122100.webp';
import ECOMMERCE_PHOTO from '../../assets/images/genvibe_ecommerce_store_1797688120913.webp';
import CUSTOM_APP_PHOTO from '../../assets/images/genvibe_custom_app_1797688121034.webp';

/**
 * PAGE 04 — STARTER WEBSITE ADVERTISING POSTER
 * Light, approachable Swiss editorial poster with prominent number & browser visual.
 */
export const Page04StarterWebsite: React.FC = () => {
  const pkg = DEVELOPMENT_PACKAGES[0];
  return (
    <PageCanvas pageNumber={4} sectionLabel="PACKAGE 01 · ONE-TIME" className="bg-white">
      <div className="px-10 py-5 h-full flex flex-col justify-between">
        {/* Header with oversized package number */}
        <div className="flex items-start justify-between gap-4 border-b border-[#092653]/14 pb-4">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
              One-Time Development
            </p>
            <h2 className="mt-2 font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#092653]">
              STARTER
              <br />
              WEBSITE
            </h2>
          </div>
          <span className="font-display text-[86px] font-extrabold leading-[0.82] tracking-[-0.05em] text-[#62C900] tabular-nums select-none">
            {pkg.number}
          </span>
        </div>

        {/* Realistic studio laptop photograph */}
        <StudioPhoto
          src={STARTER_PHOTO}
          alt="Silver laptop on a minimalist light stone desk displaying a crisp navy and green business website"
          className="my-2 border border-[#092653]/12 h-[202px] w-full"
          imgClassName="object-[center_45%]"
        />

        {/* Prominent price band */}
        <div className="bg-[#092653] text-white px-6 py-3.5 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-[#8BD93B]">
              Sri Lanka
            </p>
            <p className="font-display text-[23px] font-extrabold tabular-nums tracking-[-0.02em] leading-tight mt-0.5">
              {pkg.sriLankaPrice}
            </p>
          </div>
          <div className="h-10 w-[1px] bg-white/20 shrink-0" />
          <div className="text-right">
            <p className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-white/70">
              International
            </p>
            <p className="font-display text-[22px] font-bold tabular-nums text-[#8BD93B] leading-tight mt-0.5">
              {pkg.internationalPrice}
            </p>
          </div>
        </div>

        {/* Best for + Features */}
        <div className="mt-2.5">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5A6B82]">
            Best for
          </p>
          <p className="mt-1 text-[13px] font-medium leading-[1.46] text-[#092653]">
            {pkg.bestFor}
          </p>
        </div>

        <div className="mt-2.5 pt-3 border-t border-[#092653]/12">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-2.5">
            {pkg.featuresLabel}
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {pkg.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-[12.5px] text-[#334155]">
                <Check className="w-4 h-4 text-[#62C900] shrink-0 mt-0.5 stroke-[2.7]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Important note */}
        <div className="mt-3 bg-[#F7F9F5] border border-[#092653]/14 px-4.5 py-2.5 flex items-center justify-between gap-4">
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
 * PAGE 05 — PROFESSIONAL WEBSITE ADVERTISING POSTER
 * Sophisticated editorial grid with dark navy UI band & crisp two-column poster rhythm.
 */
export const Page05ProfessionalWebsite: React.FC = () => {
  const pkg = DEVELOPMENT_PACKAGES[1];
  return (
    <PageCanvas pageNumber={5} sectionLabel="PACKAGE 02 · ONE-TIME" className="bg-[#F7F9F5]">
      <div className="h-full flex flex-col justify-between">
        {/* Top Navy Editorial Poster Banner */}
        <div className="bg-[#092653] text-white px-10 pt-6 pb-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#8BD93B]">
              One-Time Development · {pkg.number}
            </span>
            <span className="w-12 h-[3px] bg-[#62C900]" />
          </div>
          <h2 className="mt-2.5 font-display text-[36px] font-extrabold leading-[1.03] tracking-[-0.025em]">
            PROFESSIONAL WEBSITE
          </h2>
          <p className="mt-2 text-[12.8px] leading-[1.48] text-white/78 max-w-[490px]">
            {pkg.bestFor}
          </p>
        </div>

        {/* Full-bleed desktop + mobile studio photograph */}
        <StudioPhoto
          src={PROFESSIONAL_PHOTO}
          alt="Frameless desktop monitor and smartphone on a dark navy slate desk displaying a responsive corporate website"
          className="h-[196px] w-full border-b-4 border-[#62C900]"
          imgClassName="object-[center_42%]"
          darkSurface
        />

        {/* Price + Deliverables */}
        <div className="px-10 pt-4 pb-4 flex-1 flex flex-col justify-between">
          <div className="flex items-end justify-between border-b border-[#092653]/15 pb-3.5">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#356D00] font-semibold">
                Sri Lanka Investment
              </p>
              <p className="font-display text-[29px] font-extrabold tracking-[-0.025em] text-[#092653] tabular-nums leading-tight mt-0.5">
                {pkg.sriLankaPrice}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5A6B82]">
                International
              </p>
              <p className="font-display text-[22px] font-bold text-[#356D00] tabular-nums leading-tight mt-0.5">
                {pkg.internationalPrice}
              </p>
            </div>
          </div>

          <div className="my-auto pt-3">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#092653] mb-2.5">
              {pkg.featuresLabel}
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {pkg.features.map((feat, idx) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 border-b border-[#092653]/10 pb-1.5"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#62C900] pt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#142D4E] leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="bg-white border border-[#092653]/12 px-5 py-2.5 flex items-center justify-between text-[11.5px] text-[#475569]">
              <span className="font-semibold text-[#092653]">Custom design &amp; CMS ready</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#356D00]">
                Up to 10 pages
              </span>
            </div>
            <div className="bg-[#092653] text-white px-4.5 py-2.5 flex items-center justify-between gap-4">
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
                Important
              </span>
              <p className="text-[11.5px] text-white/95 text-right">{CUSTOM_APP_QUOTE_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 06 — E-COMMERCE WEBSITE ADVERTISING POSTER
 * High-impact flagship retail poster with asymmetric geometric showcase.
 */
export const Page06EcommerceWebsite: React.FC = () => {
  const pkg = DEVELOPMENT_PACKAGES[2];
  return (
    <PageCanvas pageNumber={6} sectionLabel="PACKAGE 03 · E-COMMERCE" className="bg-white">
      <div className="px-10 py-6 h-full flex flex-col justify-between">
        {/* Bold flagship header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
              One-Time Development · Online Retail
            </span>
            <span className="font-display text-[15px] font-extrabold text-[#62C900] tabular-nums">
              {pkg.number}
            </span>
          </div>
          <h2 className="font-display text-[42px] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#092653]">
            E-COMMERCE
            <span className="text-[#62C900]">.</span>
            <br />
            <span className="text-[30px] font-bold tracking-[-0.02em] text-[#142D4E]">
              WEBSITE PACKAGE
            </span>
          </h2>
        </div>

        {/* Realistic e-commerce tabletop studio photograph */}
        <StudioPhoto
          src={ECOMMERCE_PHOTO}
          alt="Minimalist online retail tabletop featuring ceramic products, tablet, and laptop displaying a clean storefront grid"
          className="my-2 h-[212px] w-full border border-[#092653]/12"
          imgClassName="object-[center_48%]"
        />

        {/* Asymmetric Split: Price Column | Deliverables Column */}
        <div className="grid grid-cols-12 gap-6 items-stretch mt-1">
          <div className="col-span-5 bg-[#62C900] text-[#092653] p-4.5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
                Sri Lanka
              </p>
              <p className="font-display text-[22px] font-extrabold tabular-nums leading-[1.15] mt-1">
                {pkg.sriLankaPrice}
              </p>
            </div>
            <div className="border-t border-[#092653]/25 pt-2.5 mt-3">
              <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
                International
              </p>
              <p className="font-display text-[19px] font-extrabold tabular-nums leading-tight mt-0.5">
                {pkg.internationalPrice}
              </p>
            </div>
            <p className="mt-3 text-[11.5px] leading-[1.42] font-medium text-[#092653]">
              {pkg.bestFor}
            </p>
          </div>

          <div className="col-span-7 flex flex-col justify-between">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#092653] mb-1.5">
              {pkg.featuresLabel}
            </p>
            <ul className="space-y-1.5">
              {pkg.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2.5 text-[12.5px] font-medium text-[#142D4E] border-b border-[#092653]/10 pb-1 last:border-b-0"
                >
                  <span className="w-2 h-2 bg-[#62C900] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer callout + Important note */}
        <div className="space-y-2">
          <div className="border-t-2 border-[#092653] pt-2.5 flex items-center justify-between text-[11px] text-[#475569]">
            <span className="font-semibold text-[#092653]">Up to 50 initial products included</span>
            <span className="font-mono uppercase tracking-[0.1em] text-[#356D00]">
              Single Payment Gateway
            </span>
          </div>
          <div className="bg-[#F7F9F5] border border-[#092653]/14 px-4.5 py-2.5 flex items-center justify-between gap-4">
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#356D00] shrink-0">
              Important
            </span>
            <p className="text-[11.5px] font-medium text-[#092653] text-right">
              {CUSTOM_APP_QUOTE_NOTE}
            </p>
          </div>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 07 — CUSTOM WEB APPLICATION ADVERTISING POSTER
 * Executive-level technology poster with navy architecture diagram & structured scoping note.
 */
export const Page07CustomWebApp: React.FC = () => {
  const pkg = DEVELOPMENT_PACKAGES[3];
  return (
    <PageCanvas pageNumber={7} sectionLabel="PACKAGE 04 · CUSTOM SYSTEMS" className="bg-[#092653] text-white" darkSurface>
      <div className="px-10 py-6 h-full flex flex-col justify-between">
        {/* Executive Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8BD93B]">
              One-Time Development · Enterprise &amp; Bespoke
            </p>
            <h2 className="mt-2 font-display text-[36px] font-extrabold leading-[1.03] tracking-[-0.025em] text-white">
              CUSTOM WEB
              <br />
              APPLICATION
            </h2>
          </div>
          <span className="font-display text-[72px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#62C900] tabular-nums select-none">
            {pkg.number}
          </span>
        </div>

        <p className="mt-2 text-[13.5px] leading-[1.55] text-white/78 max-w-[500px]">
          {pkg.bestFor}
        </p>

        {/* Realistic executive software engineering studio photograph */}
        <StudioPhoto
          src={CUSTOM_APP_PHOTO}
          alt="Executive software engineering workspace with deep navy ambient lighting and a wide monitor showing a web application dashboard"
          className="my-3 h-[230px] w-full border border-white/15"
          imgClassName="object-[center_46%]"
          darkSurface
          vignetteBottom
        />

        {/* Pricing row */}
        <div className="border-y border-white/18 py-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8BD93B]">
              Sri Lanka Starting From
            </p>
            <p className="font-display text-[32px] font-extrabold tabular-nums text-white leading-tight mt-0.5">
              {pkg.sriLankaPrice}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/60">
              International Starting From
            </p>
            <p className="font-display text-[28px] font-extrabold tabular-nums text-[#8BD93B] leading-tight mt-0.5">
              {pkg.internationalPrice}
            </p>
          </div>
        </div>

        {/* Possible features */}
        <div className="mt-3">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8BD93B] mb-3">
            {pkg.featuresLabel}
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {pkg.features.map((feat) => (
              <div key={feat} className="flex items-center gap-2.5 text-[13px] text-white/92">
                <Check className="w-4 h-4 text-[#8BD93B] shrink-0 stroke-[2.5]" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Important note */}
        <div className="mt-3 bg-[#142D4E] border border-[#8BD93B]/35 px-5 py-3.5 flex items-center justify-between gap-4">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8BD93B] shrink-0">
            Important
          </span>
          <p className="text-[12.5px] text-white/90 text-right">
            {pkg.importantNote}
          </p>
        </div>
      </div>
    </PageCanvas>
  );
};
