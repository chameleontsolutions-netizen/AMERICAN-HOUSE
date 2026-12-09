'use client';

import { ChevronDown } from 'lucide-react';
import { motion, type MotionValue, useTransform } from 'motion/react';
import { BRAND_ASSETS, BRAND_CONFIG } from '@/lib/catalog-data';
import { BrandLogo } from './BrandLogo';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  scrollProgress: MotionValue<number>;
  onExploreClick: () => void;
}

export function HeroSection({
  scrollProgress,
  onExploreClick,
}: HeroSectionProps) {
  const bgScale = useTransform(scrollProgress, [0, 0.55], [1, 1.07]);
  const bgY = useTransform(scrollProgress, [0, 0.55], ['0%', '6%']);
  const logoOpacity = useTransform(scrollProgress, [0, 0.3], [1, 0.2]);
  const logoY = useTransform(scrollProgress, [0, 0.3], [0, -18]);

  return (
    <section
      aria-label="AMERICAN HOUSE — الصفحة الرئيسية"
      className="relative w-full h-[100dvh] md:h-[min(890px,93dvh)] min-h-[680px] overflow-hidden bg-white flex flex-col justify-between shrink-0"
    >
      {/* Background luxury bedroom photography with gentle scroll-linked parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 origin-center will-change-transform"
      >
        <StudioImage
          src={BRAND_ASSETS.heroBed}
          alt="غرفة نوم فاخرة بألحفة ومفروشات أمريكان هاوس"
          priority
          sizes="(max-width: 480px) 100vw, 430px"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Top pure white mist gradient fading cleanly behind the brand emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[44%] z-10"
        style={{
          background:
            'linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.96) 36%, rgba(255,255,255,0.68) 64%, rgba(255,255,255,0) 100%)',
        }}
      />

      {/* Brand Logo Zone */}
      <motion.div
        style={{ opacity: logoOpacity, y: logoY }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 pt-10 md:pt-11 px-6 flex justify-center"
      >
        <BrandLogo />
      </motion.div>

      {/* Bottom Royal Blue Translucent Silk-Wave Overlay */}
      <div className="relative z-20 pt-16 pb-7 px-6 flex flex-col items-center text-center">
        {/* Ambient breathing layered silk waves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-14%] bottom-0 h-[265px] overflow-hidden"
        >
          {/* Back translucent royal wave */}
          <div
            className="animate-wave-drift-reverse absolute inset-x-0 bottom-0 h-[250px] rounded-t-[65%] opacity-75 blur-[1px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(64,132,255,0.42) 0%, rgba(0,82,255,0.86) 45%, #0038CC 100%)',
            }}
          />
          {/* Middle silk wave */}
          <div
            className="animate-wave-drift absolute -left-[8%] right-[-4%] bottom-0 h-[225px] rounded-tl-[72%] rounded-tr-[42%] opacity-90"
            style={{
              background:
                'linear-gradient(175deg, rgba(59,130,246,0.52) 0%, rgba(0,82,255,0.92) 42%, #0038CC 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)',
            }}
          />
          {/* Foreground deep silk fold */}
          <div
            className="absolute inset-x-0 bottom-0 h-[185px] rounded-tl-[38%] rounded-tr-[68%]"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,82,255,0.72) 0%, rgba(0,72,235,0.95) 50%, #0038CC 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
            }}
          />
        </div>

        {/* Arabic Calligraphic Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 font-arabic-calligraphy text-white text-[34px] leading-[1.35] font-bold drop-shadow-[0_2px_14px_rgba(0,24,102,0.35)] select-none"
        >
          <span className="block">{BRAND_CONFIG.taglineLine1Ar}</span>
          <span className="block">{BRAND_CONFIG.taglineLine2Ar}</span>
        </motion.h1>

        {/* Ultra-minimal gently breathing downward chevron trigger (stationary hitbox) */}
        <button
          type="button"
          onClick={onExploreClick}
          aria-label="استكشف الأقسام"
          className="relative z-10 mt-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
        >
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center"
          >
            <ChevronDown className="w-6 h-6 stroke-[2.2]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
