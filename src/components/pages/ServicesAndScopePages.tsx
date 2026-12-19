import React from 'react';
import {
  ADDITIONAL_DEV_SERVICES,
  EXCLUSION_GROUPS,
  EXCLUSION_NOTE,
  PROCESS_STAGES,
  SUBSCRIPTION_ADDONS,
  SUBSCRIPTION_ADDON_NOTE,
} from '../../data/catalogue';
import { PageCanvas } from './PageShell';

/**
 * PAGE 13 — EXTEND YOUR WEBSITE (ADDITIONAL DEVELOPMENT SERVICES)
 */
export const Page13AdditionalDevServices: React.FC = () => {
  const categories = ['Web Builds', 'Growth & Performance', 'Systems & Integrations'] as const;

  return (
    <PageCanvas pageNumber={13} sectionLabel="ADDITIONAL SERVICES" className="bg-[#F7F9F5]">
      <div className="px-10 py-4 h-full flex flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
            Add-On Engineering
          </p>
          <h2 className="mt-1.5 font-display text-[30px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
            MORE POSSIBILITIES.
            <br />
            <span className="text-[#356D00]">MORE FUNCTIONALITY.</span>
          </h2>
          <p className="mt-2 text-[12.5px] leading-[1.48] text-[#475569]">
            Expand your website with additional features, integrations and specialised development
            services.
          </p>
        </div>

        {/* Grouped Editorial Rate Tables */}
        <div className="space-y-3 my-2">
          {categories.map((cat, idx) => {
            const rows = ADDITIONAL_DEV_SERVICES.filter((s) => s.category === cat);
            return (
              <div key={cat} className="bg-white border border-[#092653]/12 overflow-hidden">
                <div className="px-4 py-1.5 bg-[#092653] text-white flex items-center justify-between">
                  <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.14em]">
                    0{idx + 1}. {cat}
                  </span>
                  <div className="flex items-center gap-6 font-mono text-[9px] uppercase tracking-[0.12em] text-[#8BD93B]">
                    <span className="w-[104px] text-right">Sri Lanka</span>
                    <span className="w-[108px] text-right">International</span>
                  </div>
                </div>
                <table className="w-full border-collapse text-[12px]">
                  <tbody>
                    {rows.map((row) => (
                      <tr
                        key={row.service}
                        className="border-b border-[#092653]/10 last:border-b-0"
                      >
                        <td className="py-2 px-4 font-medium text-[#092653]">{row.service}</td>
                        <td className="py-2 px-2 text-right font-mono text-[11.5px] font-semibold tabular-nums text-[#092653] w-[118px] whitespace-nowrap">
                          {row.sriLanka}
                        </td>
                        <td className="py-2 px-4 text-right font-mono text-[11.5px] tabular-nums text-[#356D00] w-[124px] whitespace-nowrap">
                          {row.international}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] leading-[1.45] text-[#5A6B82] border-t border-[#092653]/15 pt-2.5">
          Website &amp; SaaS redesign services have no fixed prices — see custom quotation details
          on pages 14–15. Custom quotes are prepared following requirement review.
        </p>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 14 — OPTIONAL SUBSCRIPTION ADD-ONS
 */
export const Page14SubscriptionAddons: React.FC = () => {
  const categories = ['Technical Support', 'Website Management', 'Marketing Services'] as const;

  return (
    <PageCanvas pageNumber={16} sectionLabel="SUBSCRIPTION ADD-ONS" className="bg-white">
      <div className="px-10 py-6 h-full flex flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
            Optional Monthly Extensions
          </p>
          <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
            ADDITIONAL SUPPORT
            <br />
            WHEN YOUR BUSINESS
            <br />
            NEEDS IT.
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.55] text-[#475569]">
            Extend your selected website subscription with optional technical and management
            services.
          </p>
        </div>

        <div className="space-y-4 my-3">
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
                  <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.16em]">
                    {cat}
                  </h3>
                  <span
                    className={`font-mono text-[9.5px] uppercase tracking-[0.12em] ${
                      idx === 1 ? 'text-[#8BD93B]' : 'text-[#356D00]'
                    }`}
                  >
                    Monthly Price
                  </span>
                </div>
                <div className="space-y-2.5">
                  {rows.map((item) => (
                    <div
                      key={item.service}
                      className="flex items-baseline justify-between gap-4 text-[13px]"
                    >
                      <span className={idx === 1 ? 'text-white/90 font-medium' : 'text-[#092653] font-medium'}>
                        {item.service}
                      </span>
                      <span
                        className={`font-mono text-[12px] font-semibold text-right tabular-nums shrink-0 ${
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

        <div className="border-t-2 border-[#62C900] pt-3.5 flex items-center justify-between gap-4">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#356D00]">
            Important
          </span>
          <p className="text-[12.5px] font-medium text-[#092653] text-right">
            {SUBSCRIPTION_ADDON_NOTE}
          </p>
        </div>
      </div>
    </PageCanvas>
  );
};

/**
 * PAGE 15 — WHAT IS NOT INCLUDED?
 */
export const Page15Exclusions: React.FC = () => (
  <PageCanvas pageNumber={17} sectionLabel="SCOPE BOUNDARIES" className="bg-[#F7F9F5]">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          Understanding Your Package
        </p>
        <h2 className="mt-2 font-display text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
          CLEAR SCOPE.
          <br />
          NO UNEXPECTED
          <br />
          <span className="text-[#356D00]">SURPRISES.</span>
        </h2>
        <p className="mt-3 text-[13px] leading-[1.55] text-[#475569]">
          Unless explicitly specified in the selected plan, the following services and expenses are
          not included.
        </p>
      </div>

      {/* 4 Visually Distinct Exclusion Categories */}
      <div className="grid grid-cols-2 gap-4 my-3">
        {EXCLUSION_GROUPS.map((group) => (
          <div key={group.number} className="bg-white border border-[#092653]/12 p-5 flex flex-col">
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#092653]/12">
              <h3 className="font-display text-[12.5px] font-extrabold text-[#092653] leading-tight">
                {group.title}
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#62C900] tabular-nums">
                {group.number}
              </span>
            </div>
            <ul className="space-y-2.5 text-[12px] leading-[1.45] text-[#334155]">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#092653]/35 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Approval Policy Band */}
      <div className="bg-[#092653] text-white px-6 py-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8BD93B] shrink-0">
          Important Policy
        </span>
        <p className="text-[12.5px] font-medium text-white text-right">
          {EXCLUSION_NOTE}
        </p>
      </div>
    </div>
  </PageCanvas>
);

/**
 * PAGE 16 — FROM IDEA TO LAUNCH (8-STAGE PROCESS)
 */
export const Page16Process: React.FC = () => (
  <PageCanvas pageNumber={18} sectionLabel="DEVELOPMENT PROCESS" className="bg-white">
    <div className="px-10 py-6 h-full flex flex-col justify-between">
      <div>
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#356D00]">
          From Idea to Launch
        </p>
        <h2 className="mt-2 font-display text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#092653]">
          YOUR WEBSITE JOURNEY.
          <br />
          <span className="text-[#356D00]">CLEARLY DEFINED.</span>
        </h2>
        <div className="mt-4 w-16 h-[3px] bg-[#62C900]" />
      </div>

      {/* Connected geometric 2×4 editorial stage matrix (avoids basic vertical checklist) */}
      <div className="relative my-3">
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          {PROCESS_STAGES.map((stage, idx) => {
            const isFinal = idx === 7;
            return (
              <div
                key={stage.number}
                className={`relative p-4.5 border flex flex-col justify-between min-h-[116px] ${
                  isFinal
                    ? 'bg-[#092653] text-white border-[#092653]'
                    : idx === 0 || idx === 6
                    ? 'bg-[#F7F9F5] text-[#092653] border-[#62C900]/55'
                    : 'bg-white text-[#092653] border-[#092653]/14'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`font-display text-[34px] font-extrabold leading-none tabular-nums ${
                      isFinal ? 'text-[#8BD93B]' : 'text-[#62C900]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  {idx < 7 && (
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                        isFinal ? 'text-white/50' : 'text-[#64748B]'
                      }`}
                    >
                      → 0{idx + 2}
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <h3 className="font-display text-[13.5px] font-extrabold tracking-[0.06em]">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-1 text-[11.5px] leading-[1.45] ${
                      isFinal ? 'text-white/78' : 'text-[#475569]'
                    }`}
                  >
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Connected geometric rhythm bar */}
      <div className="border-t border-[#092653]/14 pt-3.5">
        <div className="flex items-center gap-1.5 mb-2">
          {PROCESS_STAGES.map((stage, i) => (
            <div
              key={stage.number}
              className={`h-[5px] flex-1 ${
                i < 3 ? 'bg-[#092653]' : i < 6 ? 'bg-[#142D4E]' : i === 6 ? 'bg-[#8BD93B]' : 'bg-[#62C900]'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5A6B82]">
          <span>Plan &amp; Onboard</span>
          <span>Design &amp; Engineer</span>
          <span className="text-[#356D00] font-semibold">Launch &amp; Support</span>
        </div>
      </div>
    </div>
  </PageCanvas>
);
