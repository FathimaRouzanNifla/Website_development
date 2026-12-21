import React, { useState } from 'react';
import { BRAND_INFO } from '../../data/catalogue';
import { padPageNumber } from '../../utils/flipbook';

export const PAGE_WIDTH = 630;
export const PAGE_HEIGHT = 891; // Exact 210:297 A4 portrait ratio

interface PageCanvasProps {
  children: React.ReactNode;
  pageNumber: number;
  className?: string;
  sectionLabel?: string;
  showRunningChrome?: boolean;
  darkSurface?: boolean;
}

export const PageCanvas: React.FC<PageCanvasProps> = ({
  children,
  pageNumber,
  className = '',
  sectionLabel,
  showRunningChrome = true,
  darkSurface = false,
}) => {
  const isEven = pageNumber % 2 === 0;
  const mutedText = darkSurface ? 'text-white/60' : 'text-[#5A6B82]';
  const lineColor = darkSurface ? 'border-white/15' : 'border-[#092653]/12';

  return (
    <article
      className={`relative w-[630px] h-[891px] overflow-hidden gv-paper-texture select-text ${className}`}
      aria-label={`Page ${pageNumber}`}
    >
      {showRunningChrome && (
        <header
          className={`absolute top-0 left-0 right-0 px-10 pt-6 pb-3 flex items-center justify-between border-b ${lineColor} z-20`}
        >
          <span className={`font-display text-[10px] font-bold tracking-[0.18em] uppercase ${mutedText}`}>
            {isEven ? 'GENVIBE SOLUTIONS' : sectionLabel ?? 'SERVICE CATALOGUE'}
          </span>
          <span className={`font-mono text-[9.5px] tracking-[0.12em] uppercase ${mutedText}`}>
            {isEven ? sectionLabel ?? '2026–2027 EDITION' : '2026–2027 EDITION'}
          </span>
        </header>
      )}

      <div className={showRunningChrome ? 'h-full w-full pt-[56px] pb-[52px]' : 'h-full w-full'}>
        {children}
      </div>

      {showRunningChrome && (
        <footer
          className={`absolute bottom-0 left-0 right-0 px-10 py-3.5 flex items-center justify-between border-t ${lineColor} z-20`}
        >
          {isEven ? (
            <>
              <div className="flex items-center gap-3">
                <span className={`font-mono text-[11px] font-semibold tabular-nums ${darkSurface ? 'text-white' : 'text-[#092653]'}`}>
                  {padPageNumber(pageNumber)}
                </span>
                <span className={`w-5 h-[1.5px] ${darkSurface ? 'bg-[#8BD93B]' : 'bg-[#62C900]'}`} />
                <span className={`text-[9.5px] tracking-[0.12em] uppercase ${mutedText}`}>
                  {BRAND_INFO.website}
                </span>
              </div>
              <span className={`text-[9px] tracking-[0.14em] uppercase ${mutedText}`}>
                {BRAND_INFO.mantra}
              </span>
            </>
          ) : (
            <>
              <span className={`text-[9px] tracking-[0.14em] uppercase ${mutedText}`}>
                {BRAND_INFO.market}
              </span>
              <div className="flex items-center gap-3">
                <span className={`text-[9.5px] tracking-[0.12em] uppercase ${mutedText}`}>
                  {BRAND_INFO.catalogueTitle}
                </span>
                <span className={`w-5 h-[1.5px] ${darkSurface ? 'bg-[#8BD93B]' : 'bg-[#62C900]'}`} />
                <span className={`font-mono text-[11px] font-semibold tabular-nums ${darkSurface ? 'text-white' : 'text-[#092653]'}`}>
                  {padPageNumber(pageNumber)}
                </span>
              </div>
            </>
          )}
        </footer>
      )}
    </article>
  );
};

interface LogoMarkProps {
  className?: string;
  plate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Renders the exact uploaded GenVibe Solutions logo without recreating, distorting, or recolouring.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({
  className = '',
  plate = false,
  size = 'md',
}) => {
  const heightClass = size === 'sm' ? 'h-11' : size === 'lg' ? 'h-24' : 'h-16';
  const paddingClass = plate ? (size === 'lg' ? 'p-4' : 'p-2.5') : '';

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${
        plate ? `bg-white ${paddingClass} shadow-[0_10px_30px_rgba(9,38,83,0.16)]` : ''
      } ${className}`}
    >
      <img
        src={BRAND_INFO.logoPath}
        alt="GenVibe Solutions official logo"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain block ${plate ? '' : 'mix-blend-multiply'}`}
      />
    </div>
  );
};

interface StudioPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  darkSurface?: boolean;
  vignetteBottom?: boolean;
  vignetteTop?: boolean;
}

/**
 * Displays a realistic editorial studio photograph with graceful fallback handling.
 */
export const StudioPhoto: React.FC<StudioPhotoProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'object-center',
  darkSurface = false,
  vignetteBottom = false,
  vignetteTop = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${
        darkSurface ? 'bg-[#142D4E]' : 'bg-[#F7F9F5]'
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          loading="lazy"
          decoding="async"
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover block ${imgClassName}`}
        />
      ) : (
        <div
          className={`w-full h-full flex items-center justify-center ${
            darkSurface
              ? 'bg-gradient-to-br from-[#092653] via-[#142D4E] to-[#092653]'
              : 'bg-gradient-to-br from-[#F7F9F5] via-white to-[#092653]/10'
          }`}
        >
          <p
            className={`font-display text-[13px] font-bold tracking-[0.18em] uppercase ${
              darkSurface ? 'text-white/50' : 'text-[#092653]/45'
            }`}
          >
            {BRAND_INFO.name}
          </p>
        </div>
      )}
      {vignetteTop && (
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#092653] to-transparent pointer-events-none" />
      )}
      {vignetteBottom && (
        <div
          className={`absolute inset-x-0 bottom-0 h-14 pointer-events-none ${
            darkSurface
              ? 'bg-gradient-to-t from-[#092653] to-transparent'
              : 'bg-gradient-to-t from-[#092653]/16 to-transparent'
          }`}
        />
      )}
    </div>
  );
};
