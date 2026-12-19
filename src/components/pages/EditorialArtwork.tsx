import React from 'react';

/**
 * Original abstract browser-window & geometric brand composition for Page 01 Front Cover.
 * Strictly uses GenVibe palette: #092653, #142D4E, #62C900, #8BD93B, #FFFFFF, #F7F9F5.
 */
export const CoverArtwork: React.FC = () => (
  <svg
    viewBox="0 0 550 310"
    className="w-full h-full block"
    fill="none"
    role="img"
    aria-label="Abstract layered website interface and geometric brand artwork"
  >
    {/* Background structural grid lines */}
    <g stroke="#092653" strokeOpacity="0.08" strokeWidth="1">
      <line x1="0" y1="62" x2="550" y2="62" />
      <line x1="0" y1="124" x2="550" y2="124" />
      <line x1="0" y1="186" x2="550" y2="186" />
      <line x1="0" y1="248" x2="550" y2="248" />
      <line x1="110" y1="0" x2="110" y2="310" />
      <line x1="220" y1="0" x2="220" y2="310" />
      <line x1="330" y1="0" x2="330" y2="310" />
      <line x1="440" y1="0" x2="440" y2="310" />
    </g>

    {/* Large architectural arc */}
    <path
      d="M 435 28 A 140 140 0 1 0 435 282"
      stroke="#092653"
      strokeWidth="28"
      strokeOpacity="0.06"
      fill="none"
    />

    {/* Back geometric navy monolith */}
    <rect x="295" y="18" width="215" height="215" fill="#142D4E" />
    <rect x="315" y="38" width="175" height="10" fill="#8BD93B" fillOpacity="0.85" />
    <rect x="315" y="60" width="90" height="6" fill="#FFFFFF" fillOpacity="0.3" />
    <rect x="315" y="88" width="76" height="68" fill="#FFFFFF" fillOpacity="0.08" />
    <rect x="403" y="88" width="87" height="30" fill="#62C900" fillOpacity="0.28" />
    <rect x="403" y="126" width="87" height="30" fill="#FFFFFF" fillOpacity="0.12" />
    <rect x="315" y="172" width="175" height="40" fill="#FFFFFF" fillOpacity="0.06" />

    {/* Primary abstract browser window */}
    <rect x="24" y="42" width="368" height="224" fill="#FFFFFF" stroke="#092653" strokeWidth="2" />
    <rect x="24" y="42" width="368" height="28" fill="#092653" />
    <rect x="40" y="53" width="14" height="6" fill="#62C900" />
    <rect x="60" y="53" width="14" height="6" fill="#8BD93B" fillOpacity="0.65" />
    <rect x="80" y="53" width="14" height="6" fill="#FFFFFF" fillOpacity="0.35" />
    <rect x="122" y="50" width="190" height="12" fill="#FFFFFF" fillOpacity="0.14" />

    {/* Inside primary browser: Swiss editorial layout */}
    <rect x="44" y="88" width="150" height="16" fill="#092653" />
    <rect x="44" y="112" width="108" height="12" fill="#092653" fillOpacity="0.72" />
    <rect x="44" y="138" width="142" height="5" fill="#092653" fillOpacity="0.18" />
    <rect x="44" y="149" width="126" height="5" fill="#092653" fillOpacity="0.14" />
    <rect x="44" y="160" width="134" height="5" fill="#092653" fillOpacity="0.14" />
    <rect x="44" y="182" width="84" height="22" fill="#62C900" />
    <rect x="138" y="182" width="52" height="22" fill="#F7F9F5" stroke="#092653" strokeWidth="1" />

    {/* Right composition inside browser */}
    <rect x="218" y="88" width="152" height="116" fill="#F7F9F5" />
    <path d="M218 204 L294 128 L370 204 Z" fill="#092653" />
    <path d="M276 204 L328 152 L370 194 L370 204 Z" fill="#62C900" />
    <circle cx="260" cy="122" r="14" fill="#8BD93B" />

    {/* Bottom mini strip inside browser */}
    <rect x="44" y="220" width="96" height="26" fill="#F7F9F5" stroke="#092653" strokeOpacity="0.14" />
    <rect x="54" y="229" width="44" height="5" fill="#092653" />
    <rect x="154" y="220" width="96" height="26" fill="#F7F9F5" stroke="#092653" strokeOpacity="0.14" />
    <rect x="164" y="229" width="52" height="5" fill="#62C900" />
    <rect x="264" y="220" width="106" height="26" fill="#092653" />
    <rect x="276" y="229" width="60" height="5" fill="#8BD93B" />

    {/* Floating mobile screen frame */}
    <rect x="404" y="138" width="114" height="154" fill="#FFFFFF" stroke="#092653" strokeWidth="2" />
    <rect x="404" y="138" width="114" height="18" fill="#62C900" />
    <rect x="418" y="168" width="86" height="44" fill="#092653" />
    <path d="M418 212 L462 178 L504 212 Z" fill="#8BD93B" fillOpacity="0.8" />
    <rect x="418" y="224" width="62" height="6" fill="#092653" />
    <rect x="418" y="236" width="82" height="4" fill="#092653" fillOpacity="0.2" />
    <rect x="418" y="246" width="74" height="4" fill="#092653" fillOpacity="0.16" />
    <rect x="418" y="262" width="86" height="18" fill="#142D4E" />

    {/* Sharp green structural bar */}
    <rect x="0" y="284" width="196" height="8" fill="#62C900" />
    <rect x="206" y="284" width="38" height="8" fill="#8BD93B" />
  </svg>
);

/**
 * Page 04: Starter Website browser artwork
 */
export const StarterBrowserArt: React.FC = () => (
  <svg viewBox="0 0 540 240" className="w-full h-full block" fill="none" role="img" aria-label="Clean starter business website browser composition">
    <rect x="0" y="0" width="540" height="240" fill="#F7F9F5" />
    {/* Offset navy backing plate */}
    <rect x="46" y="34" width="468" height="186" fill="#092653" />
    {/* Main browser frame */}
    <rect x="28" y="18" width="468" height="186" fill="#FFFFFF" stroke="#092653" strokeWidth="1.5" />
    <rect x="28" y="18" width="468" height="26" fill="#142D4E" />
    <rect x="44" y="28" width="10" height="5" fill="#62C900" />
    <rect x="59" y="28" width="10" height="5" fill="#8BD93B" />
    <rect x="74" y="28" width="10" height="5" fill="#FFFFFF" fillOpacity="0.4" />
    <rect x="108" y="25" width="220" height="11" fill="#FFFFFF" fillOpacity="0.12" />
    {/* Top nav representation */}
    <rect x="48" y="56" width="56" height="8" fill="#092653" />
    <rect x="330" y="58" width="28" height="4" fill="#092653" fillOpacity="0.25" />
    <rect x="368" y="58" width="28" height="4" fill="#092653" fillOpacity="0.25" />
    <rect x="406" y="58" width="28" height="4" fill="#092653" fillOpacity="0.25" />
    <rect x="444" y="54" width="32" height="12" fill="#62C900" />
    {/* Hero block */}
    <rect x="48" y="84" width="188" height="14" fill="#092653" />
    <rect x="48" y="106" width="144" height="10" fill="#092653" fillOpacity="0.6" />
    <rect x="48" y="128" width="176" height="4.5" fill="#092653" fillOpacity="0.16" />
    <rect x="48" y="138" width="152" height="4.5" fill="#092653" fillOpacity="0.14" />
    <rect x="48" y="156" width="90" height="22" fill="#62C900" />
    <rect x="268" y="82" width="208" height="96" fill="#F7F9F5" stroke="#092653" strokeOpacity="0.12" />
    <rect x="268" y="82" width="76" height="96" fill="#092653" />
    <path d="M268 178 L344 106 L344 178 Z" fill="#62C900" />
    <rect x="362" y="102" width="94" height="6" fill="#092653" />
    <rect x="362" y="116" width="72" height="5" fill="#092653" fillOpacity="0.22" />
    <rect x="362" y="138" width="94" height="24" fill="#FFFFFF" stroke="#092653" strokeOpacity="0.15" />
    {/* 5-page indicator strip */}
    <g>
      <rect x="48" y="190" width="78" height="4" fill="#62C900" />
      <rect x="134" y="190" width="78" height="4" fill="#092653" fillOpacity="0.2" />
      <rect x="220" y="190" width="78" height="4" fill="#092653" fillOpacity="0.2" />
      <rect x="306" y="190" width="78" height="4" fill="#092653" fillOpacity="0.2" />
      <rect x="392" y="190" width="84" height="4" fill="#092653" fillOpacity="0.2" />
    </g>
    {/* Contact pin glyph */}
    <rect x="434" y="150" width="16" height="16" fill="#8BD93B" />
    <path d="M442 154 L445 158 L442 162 L439 158 Z" fill="#092653" />
  </svg>
);

/**
 * Page 05: Professional Website desktop + mobile layered composition
 */
export const ProfessionalInterfaceArt: React.FC = () => (
  <svg viewBox="0 0 540 230" className="w-full h-full block" fill="none" role="img" aria-label="Desktop and mobile corporate website composition with CMS modules">
    <rect width="540" height="230" fill="#092653" />
    {/* Subtle vertical editorial guide lines */}
    <line x1="135" y1="0" x2="135" y2="230" stroke="#FFFFFF" strokeOpacity="0.06" />
    <line x1="270" y1="0" x2="270" y2="230" stroke="#FFFFFF" strokeOpacity="0.06" />
    <line x1="405" y1="0" x2="405" y2="230" stroke="#FFFFFF" strokeOpacity="0.06" />

    {/* Desktop corporate window */}
    <rect x="26" y="24" width="388" height="182" fill="#FFFFFF" />
    <rect x="26" y="24" width="388" height="24" fill="#F7F9F5" />
    <line x1="26" y1="48" x2="414" y2="48" stroke="#092653" strokeOpacity="0.14" />
    <rect x="40" y="33" width="40" height="6" fill="#092653" />
    <rect x="318" y="33" width="80" height="6" fill="#62C900" />

    {/* Split editorial content */}
    <rect x="42" y="64" width="142" height="128" fill="#142D4E" />
    <rect x="56" y="80" width="90" height="10" fill="#FFFFFF" />
    <rect x="56" y="96" width="66" height="8" fill="#8BD93B" />
    <rect x="56" y="122" width="106" height="4" fill="#FFFFFF" fillOpacity="0.35" />
    <rect x="56" y="132" width="94" height="4" fill="#FFFFFF" fillOpacity="0.25" />
    <rect x="56" y="156" width="68" height="20" fill="#62C900" />

    {/* CMS Blog & Analytics Modules */}
    <rect x="200" y="64" width="198" height="62" fill="#F7F9F5" />
    <rect x="212" y="76" width="46" height="38" fill="#092653" />
    <rect x="268" y="76" width="56" height="5" fill="#092653" />
    <rect x="268" y="88" width="112" height="4" fill="#092653" fillOpacity="0.2" />
    <rect x="268" y="98" width="84" height="4" fill="#092653" fillOpacity="0.16" />
    <rect x="268" y="109" width="38" height="4" fill="#62C900" />

    {/* Analytics bar chart module */}
    <rect x="200" y="138" width="198" height="54" fill="#FFFFFF" stroke="#092653" strokeOpacity="0.14" />
    <rect x="214" y="172" width="14" height="10" fill="#092653" fillOpacity="0.2" />
    <rect x="236" y="164" width="14" height="18" fill="#092653" fillOpacity="0.35" />
    <rect x="258" y="156" width="14" height="26" fill="#092653" fillOpacity="0.55" />
    <rect x="280" y="149" width="14" height="33" fill="#092653" />
    <rect x="302" y="153" width="14" height="29" fill="#8BD93B" />
    <rect x="324" y="146" width="14" height="36" fill="#62C900" />
    <rect x="352" y="150" width="32" height="12" fill="#F7F9F5" />
    <rect x="352" y="168" width="32" height="12" fill="#62C900" fillOpacity="0.22" />

    {/* Overlapping mobile responsive preview */}
    <rect x="394" y="54" width="118" height="162" fill="#FFFFFF" stroke="#092653" strokeWidth="2.5" />
    <rect x="394" y="54" width="118" height="22" fill="#62C900" />
    <rect x="434" y="62" width="38" height="5" fill="#092653" />
    <rect x="408" y="88" width="90" height="46" fill="#092653" />
    <path d="M408 134 L452 96 L498 134 Z" fill="#8BD93B" fillOpacity="0.7" />
    <rect x="408" y="146" width="76" height="6" fill="#092653" />
    <rect x="408" y="158" width="88" height="4" fill="#092653" fillOpacity="0.2" />
    <rect x="408" y="168" width="66" height="4" fill="#092653" fillOpacity="0.18" />
    <rect x="408" y="182" width="90" height="22" fill="#142D4E" />
  </svg>
);

/**
 * Page 06: E-Commerce original product-grid & checkout interface artwork
 */
export const EcommerceGridArt: React.FC = () => (
  <svg viewBox="0 0 540 245" className="w-full h-full block" fill="none" role="img" aria-label="Abstract online store product grid and checkout interface composition">
    <rect width="540" height="245" fill="#F7F9F5" />
    {/* Storefront product catalogue grid */}
    <rect x="18" y="16" width="340" height="214" fill="#FFFFFF" stroke="#092653" strokeWidth="1.5" />
    <rect x="18" y="16" width="340" height="26" fill="#092653" />
    <rect x="32" y="26" width="72" height="6" fill="#8BD93B" />
    <rect x="278" y="24" width="64" height="10" fill="#FFFFFF" fillOpacity="0.16" />

    {/* 2x2 geometric product cards */}
    <g>
      <rect x="32" y="54" width="150" height="78" fill="#F7F9F5" />
      <rect x="42" y="64" width="60" height="58" fill="#092653" />
      <circle cx="72" cy="93" r="16" fill="#8BD93B" />
      <rect x="112" y="70" width="58" height="6" fill="#092653" />
      <rect x="112" y="83" width="44" height="4" fill="#092653" fillOpacity="0.22" />
      <rect x="112" y="102" width="42" height="12" fill="#62C900" />
    </g>
    <g>
      <rect x="194" y="54" width="150" height="78" fill="#F7F9F5" />
      <rect x="204" y="64" width="60" height="58" fill="#142D4E" />
      <path d="M214 112 L234 74 L254 112 Z" fill="#62C900" />
      <rect x="274" y="70" width="56" height="6" fill="#092653" />
      <rect x="274" y="83" width="40" height="4" fill="#092653" fillOpacity="0.22" />
      <rect x="274" y="102" width="42" height="12" fill="#092653" />
    </g>
    <g>
      <rect x="32" y="142" width="150" height="76" fill="#F7F9F5" />
      <rect x="42" y="152" width="60" height="56" fill="#62C900" />
      <rect x="54" y="164" width="36" height="32" fill="#FFFFFF" fillOpacity="0.9" />
      <rect x="112" y="158" width="54" height="6" fill="#092653" />
      <rect x="112" y="171" width="38" height="4" fill="#092653" fillOpacity="0.22" />
      <rect x="112" y="189" width="42" height="12" fill="#092653" />
    </g>
    <g>
      <rect x="194" y="142" width="150" height="76" fill="#F7F9F5" />
      <rect x="204" y="152" width="60" height="56" fill="#8BD93B" />
      <circle cx="234" cy="180" r="14" fill="#092653" />
      <rect x="274" y="158" width="58" height="6" fill="#092653" />
      <rect x="274" y="171" width="42" height="4" fill="#092653" fillOpacity="0.22" />
      <rect x="274" y="189" width="42" height="12" fill="#62C900" />
    </g>

    {/* Checkout & Order summary panel */}
    <rect x="374" y="28" width="148" height="202" fill="#092653" />
    <rect x="390" y="46" width="84" height="8" fill="#FFFFFF" />
    <rect x="390" y="60" width="52" height="5" fill="#8BD93B" />
    <line x1="390" y1="80" x2="506" y2="80" stroke="#FFFFFF" strokeOpacity="0.18" />

    <rect x="390" y="94" width="68" height="5" fill="#FFFFFF" fillOpacity="0.5" />
    <rect x="474" y="94" width="32" height="5" fill="#FFFFFF" />
    <rect x="390" y="112" width="58" height="5" fill="#FFFFFF" fillOpacity="0.5" />
    <rect x="474" y="112" width="32" height="5" fill="#FFFFFF" />
    <rect x="390" y="130" width="62" height="5" fill="#FFFFFF" fillOpacity="0.5" />
    <rect x="474" y="130" width="32" height="5" fill="#FFFFFF" />

    <line x1="390" y1="152" x2="506" y2="152" stroke="#FFFFFF" strokeOpacity="0.18" />
    <rect x="390" y="164" width="44" height="7" fill="#8BD93B" />
    <rect x="454" y="162" width="52" height="10" fill="#FFFFFF" />
    <rect x="390" y="188" width="116" height="26" fill="#62C900" />
    <rect x="416" y="198" width="64" height="6" fill="#092653" />
  </svg>
);

/**
 * Page 07: Custom Web Application executive architecture composition
 */
export const CustomAppArchitectureArt: React.FC = () => (
  <svg viewBox="0 0 540 236" className="w-full h-full block" fill="none" role="img" aria-label="Custom web application workflows, database, and API architecture diagram">
    <rect width="540" height="236" fill="#142D4E" />
    {/* Subtle dot grid */}
    {Array.from({ length: 9 }).map((_, c) =>
      Array.from({ length: 5 }).map((__, r) => (
        <circle
          key={`${c}-${r}`}
          cx={36 + c * 58}
          cy={28 + r * 44}
          r="1.5"
          fill="#FFFFFF"
          fillOpacity="0.12"
        />
      ))
    )}

    {/* Connection vectors */}
    <path d="M138 72 L212 72" stroke="#8BD93B" strokeWidth="2" />
    <path d="M138 164 L212 164" stroke="#62C900" strokeWidth="2" />
    <path d="M332 118 L398 118" stroke="#8BD93B" strokeWidth="2" />
    <path d="M272 102 L272 134" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />

    {/* Left Column: Auth & Workflow Nodes */}
    <rect x="26" y="34" width="112" height="76" fill="#092653" stroke="#8BD93B" strokeWidth="1.5" />
    <rect x="40" y="50" width="44" height="6" fill="#8BD93B" />
    <rect x="40" y="66" width="82" height="5" fill="#FFFFFF" fillOpacity="0.35" />
    <rect x="40" y="80" width="66" height="5" fill="#FFFFFF" fillOpacity="0.22" />
    <rect x="40" y="94" width="28" height="4" fill="#62C900" />

    <rect x="26" y="126" width="112" height="76" fill="#092653" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2" />
    <rect x="40" y="142" width="52" height="6" fill="#FFFFFF" />
    <rect x="40" y="158" width="82" height="5" fill="#FFFFFF" fillOpacity="0.28" />
    <rect x="40" y="172" width="58" height="5" fill="#FFFFFF" fillOpacity="0.22" />
    <rect x="40" y="186" width="46" height="4" fill="#8BD93B" />

    {/* Center Column: Core Engine & Database Layer */}
    <rect x="212" y="26" width="120" height="76" fill="#FFFFFF" />
    <rect x="226" y="42" width="62" height="7" fill="#092653" />
    <rect x="226" y="58" width="90" height="12" fill="#F7F9F5" />
    <rect x="226" y="76" width="90" height="12" fill="#62C900" />

    {/* Database cylinder representation */}
    <rect x="212" y="134" width="120" height="76" fill="#092653" stroke="#62C900" strokeWidth="1.5" />
    <ellipse cx="272" cy="152" rx="40" ry="9" fill="#142D4E" stroke="#8BD93B" strokeWidth="1.5" />
    <path d="M232 152 L232 186 A40 9 0 0 0 312 186 L312 152" fill="#142D4E" stroke="#8BD93B" strokeWidth="1.5" />
    <path d="M232 169 A40 9 0 0 0 312 169" stroke="#62C900" strokeWidth="1.5" fill="none" />

    {/* Right Column: Executive Reporting Dashboard */}
    <rect x="398" y="34" width="116" height="168" fill="#FFFFFF" />
    <rect x="398" y="34" width="116" height="22" fill="#62C900" />
    <rect x="412" y="42" width="54" height="6" fill="#092653" />
    <rect x="412" y="72" width="88" height="32" fill="#F7F9F5" />
    <path d="M418 96 L438 84 L456 90 L476 76 L494 82" stroke="#092653" strokeWidth="2" fill="none" />
    <rect x="412" y="116" width="40" height="28" fill="#092653" />
    <rect x="460" y="116" width="40" height="28" fill="#8BD93B" />
    <rect x="412" y="156" width="88" height="6" fill="#092653" />
    <rect x="412" y="168" width="70" height="5" fill="#092653" fillOpacity="0.22" />
    <rect x="412" y="180" width="80" height="5" fill="#092653" fillOpacity="0.16" />
  </svg>
);

/**
 * Page 09: Minimalist Starter Subscription Preview Composition
 */
export const StarterSubPreviewArt: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full h-full block" fill="none" role="img" aria-label="Minimalist managed website subscription preview">
    <rect width="540" height="165" fill="#F7F9F5" />
    <rect x="20" y="16" width="320" height="133" fill="#FFFFFF" stroke="#092653" strokeWidth="1.4" />
    <rect x="20" y="16" width="320" height="20" fill="#092653" />
    <rect x="34" y="23" width="32" height="5" fill="#62C900" />
    <rect x="36" y="52" width="136" height="10" fill="#092653" />
    <rect x="36" y="68" width="102" height="6" fill="#092653" fillOpacity="0.3" />
    <rect x="36" y="88" width="76" height="18" fill="#62C900" />
    <rect x="36" y="118" width="286" height="18" fill="#F7F9F5" />
    <rect x="196" y="50" width="126" height="58" fill="#142D4E" />
    <path d="M196 108 L260 66 L322 108 Z" fill="#8BD93B" fillOpacity="0.82" />

    {/* Managed shield & uptime pillars */}
    <rect x="358" y="16" width="162" height="133" fill="#092653" />
    <rect x="374" y="34" width="60" height="6" fill="#8BD93B" />
    <rect x="374" y="54" width="130" height="18" fill="#FFFFFF" fillOpacity="0.1" />
    <rect x="374" y="54" width="102" height="18" fill="#62C900" fillOpacity="0.35" />
    <rect x="374" y="82" width="130" height="18" fill="#FFFFFF" fillOpacity="0.1" />
    <rect x="374" y="82" width="118" height="18" fill="#8BD93B" fillOpacity="0.4" />
    <rect x="374" y="110" width="130" height="18" fill="#FFFFFF" fillOpacity="0.1" />
    <rect x="374" y="110" width="90" height="18" fill="#FFFFFF" fillOpacity="0.22" />
  </svg>
);

/**
 * Page 10: Business Subscription CMS & Analytics Visual
 */
export const BusinessSubPreviewArt: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full h-full block" fill="none" role="img" aria-label="Layered business website CMS and analytics interface">
    <rect width="540" height="165" fill="#142D4E" />
    <rect x="20" y="18" width="210" height="130" fill="#FFFFFF" />
    <rect x="20" y="18" width="210" height="18" fill="#62C900" />
    <rect x="36" y="50" width="84" height="8" fill="#092653" />
    <rect x="36" y="68" width="178" height="4" fill="#092653" fillOpacity="0.2" />
    <rect x="36" y="78" width="160" height="4" fill="#092653" fillOpacity="0.16" />
    <rect x="36" y="98" width="82" height="36" fill="#F7F9F5" stroke="#092653" strokeOpacity="0.12" />
    <rect x="130" y="98" width="82" height="36" fill="#092653" />

    <rect x="246" y="18" width="146" height="130" fill="#092653" stroke="#8BD93B" strokeWidth="1.2" />
    <rect x="262" y="34" width="60" height="6" fill="#8BD93B" />
    <rect x="262" y="96" width="16" height="34" fill="#FFFFFF" fillOpacity="0.25" />
    <rect x="286" y="84" width="16" height="46" fill="#FFFFFF" fillOpacity="0.45" />
    <rect x="310" y="70" width="16" height="60" fill="#8BD93B" />
    <rect x="334" y="56" width="16" height="74" fill="#62C900" />
    <rect x="358" y="64" width="16" height="66" fill="#FFFFFF" />

    <rect x="408" y="18" width="112" height="130" fill="#F7F9F5" />
    <rect x="422" y="34" width="84" height="46" fill="#092653" />
    <path d="M430 68 L448 52 L466 60 L496 42" stroke="#8BD93B" strokeWidth="2.5" fill="none" />
    <rect x="422" y="94" width="84" height="14" fill="#62C900" />
    <rect x="422" y="116" width="62" height="6" fill="#092653" fillOpacity="0.25" />
  </svg>
);

/**
 * Page 11: Online Store Subscription Storefront Art
 */
export const StoreSubPreviewArt: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full h-full block" fill="none" role="img" aria-label="Managed online storefront and order notification interface">
    <rect width="540" height="165" fill="#F7F9F5" />
    <rect x="16" y="14" width="112" height="137" fill="#FFFFFF" stroke="#092653" strokeOpacity="0.18" />
    <rect x="26" y="24" width="92" height="66" fill="#092653" />
    <circle cx="72" cy="57" r="18" fill="#62C900" />
    <rect x="26" y="102" width="66" height="6" fill="#092653" />
    <rect x="26" y="118" width="92" height="20" fill="#62C900" />

    <rect x="142" y="14" width="112" height="137" fill="#FFFFFF" stroke="#092653" strokeOpacity="0.18" />
    <rect x="152" y="24" width="92" height="66" fill="#142D4E" />
    <path d="M168 80 L198 34 L228 80 Z" fill="#8BD93B" />
    <rect x="152" y="102" width="70" height="6" fill="#092653" />
    <rect x="152" y="118" width="92" height="20" fill="#092653" />

    <rect x="268" y="14" width="112" height="137" fill="#FFFFFF" stroke="#092653" strokeOpacity="0.18" />
    <rect x="278" y="24" width="92" height="66" fill="#62C900" />
    <rect x="300" y="40" width="48" height="34" fill="#FFFFFF" />
    <rect x="278" y="102" width="58" height="6" fill="#092653" />
    <rect x="278" y="118" width="92" height="20" fill="#142D4E" />

    <rect x="394" y="14" width="130" height="137" fill="#092653" />
    <rect x="410" y="30" width="70" height="6" fill="#8BD93B" />
    <rect x="410" y="48" width="98" height="24" fill="#FFFFFF" fillOpacity="0.1" />
    <rect x="420" y="57" width="44" height="5" fill="#FFFFFF" />
    <rect x="480" y="55" width="20" height="10" fill="#62C900" />
    <rect x="410" y="80" width="98" height="24" fill="#FFFFFF" fillOpacity="0.1" />
    <rect x="420" y="89" width="54" height="5" fill="#FFFFFF" />
    <rect x="480" y="87" width="20" height="10" fill="#8BD93B" />
    <rect x="410" y="114" width="98" height="22" fill="#62C900" />
  </svg>
);

/**
 * Page 22: Minimal geometric closing artwork
 */
export const BackCoverGeometry: React.FC = () => (
  <svg viewBox="0 0 630 220" className="w-full h-full block" fill="none" aria-hidden="true">
    <path d="M0 220 L210 55 L420 220 Z" fill="#142D4E" />
    <path d="M250 220 L460 28 L630 165 L630 220 Z" fill="#62C900" fillOpacity="0.18" />
    <path d="M360 220 L515 95 L630 185 L630 220 Z" fill="#62C900" fillOpacity="0.45" />
    <line x1="0" y1="150" x2="630" y2="150" stroke="#8BD93B" strokeOpacity="0.25" strokeWidth="1" />
    <line x1="160" y1="0" x2="160" y2="220" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
    <line x1="470" y1="0" x2="470" y2="220" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
  </svg>
);
