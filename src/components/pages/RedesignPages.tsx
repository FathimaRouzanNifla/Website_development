import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  REDESIGN_AUDIT_STEPS,
  REDESIGN_PRICING_NOTE,
  REDESIGN_REVIEW_AREAS,
  REDESIGN_SERVICES,
  TOTAL_PAGES,
} from '../../data/catalogue';
import { PageCanvas, StudioPhoto } from './PageShell';

import REDESIGN_AUDIT_PHOTO from '../../assets/images/genvibe_redesign_audit_1797693782124.webp';

interface RedesignNavProps {
  onNavigate?: (pageNumber: number) => void;
  interactive?: boolean;
}

/**
 * PAGE 14 — WEBSITE & SAAS REDESIGN – CUSTOM QUOTATION (OVERVIEW)
 */
export const Page14RedesignOverview: React.FC = () => (
  <PageCanvas pageNumber={14} sectionLabel="WEBSITE & SAAS REDESIGN" className="bg-white">
    <div className="px-10 py-5 h-full flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
            Custom Quotation Service
          </p>
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#092653]">
            No Fixed Prices
          </span>
        </div>
        <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
          Website &amp; SaaS Redesign
          <br />
          <span className="text-[#356D00]">– Custom Quotation</span>
        </h2>
        <p className="mt-2 text-[12.5px] leading-[1.52] text-[#475569] max-w-[500px]">
          Every redesign starts with understanding what already exists. We evaluate your live
          platform, previous designs and technical needs before proposing a tailored quotation.
        </p>
      </div>

      {/* Realistic studio audit photograph */}
      <StudioPhoto
        src={REDESIGN_AUDIT_PHOTO}
        alt="UX design review desk with silver laptop displaying a modern SaaS dashboard alongside wireframe sketches"
        className="my-2.5 h-[196px] w-full border border-[#092653]/12"
        imgClassName="object-[center_64%]"
      />

      {/* Four redesign disciplines */}
      <div>
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#092653] mb-2.5">
          Redesign Services We Offer
        </p>
        <div className="grid grid-cols-2 gap-3">
          {REDESIGN_SERVICES.map((item) => (
            <div
              key={item.number}
              className="bg-[#F7F9F5] border border-[#092653]/12 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#092653]/10">
                  <span className="font-mono text-[11px] font-semibold text-[#62C900] tabular-nums">
                    {item.number}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#356D00] font-semibold">
                    Custom Quote
                  </span>
                </div>
                <h3 className="font-display text-[13.5px] font-extrabold text-[#092653] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#475569]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prominent no-fixed-pricing policy bar */}
      <div className="mt-2 bg-[#092653] text-white px-5 py-3.5 border-l-4 border-[#62C900]">
        <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B]">
          Important Pricing Policy
        </p>
        <p className="mt-1 text-[12px] leading-[1.45] text-white/95 font-medium">
          {REDESIGN_PRICING_NOTE}
        </p>
      </div>
    </div>
  </PageCanvas>
);

/**
 * PAGE 15 — WEBSITE & SAAS REDESIGN: AUDIT & CUSTOM QUOTATION PROCESS
 */
export const Page15RedesignProcess: React.FC<RedesignNavProps> = ({
  onNavigate,
  interactive = true,
}) => (
  <PageCanvas
    pageNumber={15}
    sectionLabel="REDESIGN AUDIT & PROCESS"
    className="bg-[#092653] text-white"
    darkSurface
  >
    <div className="px-10 py-5 h-full flex flex-col justify-between">
      {/* Header */}
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8BD93B]">
          How Quotation Works
        </p>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.04] tracking-[-0.025em] text-white">
          AUDIT FIRST.
          <br />
          <span className="text-[#8BD93B]">CUSTOM QUOTATION</span>
          <br />
          SECOND.
        </h2>
        <p className="mt-2.5 text-[12.5px] leading-[1.54] text-white/78 max-w-[495px]">
          Because every legacy website and SaaS platform has unique design, usability and technical
          complexity, we prepare your scope, timeline and quotation only after completing an audit.
        </p>
      </div>

      {/* 4-Stage Audit & Proposal Sequence */}
      <div className="space-y-2.5 my-2">
        {REDESIGN_AUDIT_STEPS.map((step, idx) => (
          <div
            key={step.number}
            className={`px-4.5 py-3.5 border flex items-start gap-4 ${
              idx === 3
                ? 'bg-[#142D4E] border-[#62C900]/70'
                : 'bg-[#142D4E]/70 border-white/14'
            }`}
          >
            <span className="font-display text-[26px] font-extrabold leading-none text-[#8BD93B] tabular-nums shrink-0 pt-0.5">
              {step.number}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-[14px] font-extrabold uppercase tracking-[0.04em] text-white">
                {step.title}
              </h3>
              <p className="mt-1 text-[11.8px] leading-[1.48] text-white/80">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* What we review */}
      <div className="border-t border-b border-white/16 py-3.5">
        <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B] mb-2.5">
          What We Review Before Quoting
        </p>
        <div className="grid grid-cols-2 gap-x-5 gap-y-2">
          {REDESIGN_REVIEW_AREAS.map((area) => (
            <div key={area} className="flex items-start gap-2 text-[12px] text-white/90 leading-snug">
              <Check className="w-3.5 h-3.5 text-[#8BD93B] shrink-0 mt-0.5 stroke-[2.6]" />
              <span>{area}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Closing CTA strip */}
      <div className="flex items-center justify-between gap-4 pt-1">
        <p className="text-[11.5px] leading-[1.45] text-white/75 max-w-[330px]">
          Pricing depends solely on the audit findings and confirmed project requirements—no fixed
          redesign packages.
        </p>
        {interactive && onNavigate ? (
          <button
            type="button"
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(TOTAL_PAGES);
            }}
            className="px-4 py-2.5 bg-[#62C900] text-[#092653] font-display text-[11px] font-extrabold uppercase tracking-[0.08em] hover:bg-[#8BD93B] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
          >
            Request Audit
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="px-4 py-2.5 bg-[#62C900] text-[#092653] font-display text-[11px] font-extrabold uppercase tracking-[0.08em] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
            Request Audit
          </span>
        )}
      </div>
    </div>
  </PageCanvas>
);
