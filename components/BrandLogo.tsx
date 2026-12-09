'use client';

import { BRAND_ASSETS } from '@/lib/catalog-data';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div
      dir="ltr"
      className="flex flex-col items-center select-none"
      aria-label="AMERICAN HOUSE"
    >
      {/* Official 3-layer blue wave emblem isolated cleanly from transparent brand PNG */}
      <div
        className={`relative overflow-hidden ${
          compact ? 'w-[86px] h-[60px]' : 'w-[126px] h-[88px]'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BRAND_ASSETS.logoPngPath}
          alt="AMERICAN HOUSE Wave Emblem"
          referrerPolicy="no-referrer"
          className={`max-w-none object-contain object-left pointer-events-none ${
            compact ? 'w-[242px] h-[60px]' : 'w-[354px] h-[88px]'
          }`}
        />
      </div>

      {/* Stacked wordmark matching mockup proportions */}
      <span
        className={`font-brand-en font-extrabold text-[#0052FF] tracking-[0.03em] leading-none ${
          compact ? 'text-[18px] mt-1' : 'text-[27px] mt-1.5'
        }`}
      >
        AMERICAN
      </span>
      <span
        className={`font-brand-en font-semibold text-[#0052FF] leading-none ${
          compact
            ? 'text-[10px] tracking-[0.42em] pl-[0.42em] mt-1'
            : 'text-[14px] tracking-[0.45em] pl-[0.45em] mt-1.5'
        }`}
      >
        HOUSE
      </span>
    </div>
  );
}
