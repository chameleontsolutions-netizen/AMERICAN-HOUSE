'use client';

import {
  ArrowLeftRight,
  BedDouble,
  ChevronRight,
  Facebook,
  Film,
  Globe,
  Instagram,
  MessageCircle,
  Music2,
  Play,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND_ASSETS,
  BRAND_CONFIG,
  CATEGORIES,
  SOCIAL_LINKS,
} from '@/lib/catalog-data';
import type { CategoryId, SocialPlatform } from '@/lib/catalog-types';
import { StudioImage } from './StudioImage';

function renderCategoryIcon(categoryId: CategoryId) {
  switch (categoryId) {
    case 'mattresses':
      return <BedDouble className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />;
    case 'beddings':
      return <Sparkles className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />;
    case 'compare':
      return <ArrowLeftRight className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />;
    case 'videos':
      return <Film className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />;
  }
}

interface HubSectionProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

function renderSocialIcon(platform: SocialPlatform) {
  switch (platform) {
    case 'facebook':
      return <Facebook className="w-[24px] h-[24px] stroke-[2.15]" />;
    case 'instagram':
      return <Instagram className="w-[24px] h-[24px] stroke-[2.15]" />;
    case 'tiktok':
      return <Music2 className="w-[24px] h-[24px] stroke-[2.2]" />;
    case 'website':
      return <Globe className="w-[24px] h-[24px] stroke-[2.05]" />;
  }
}

export function HubSection({ onSelectCategory }: HubSectionProps) {
  const quickWhatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'مرحباً AMERICAN HOUSE، أرغب في التواصل والاستفسار عن المنتجات.'
  )}`;

  return (
    <section
      id="hub-section"
      aria-label="مركز الروابط والأقسام"
      className="relative w-full min-h-[100dvh] md:min-h-[min(860px,92dvh)] flex flex-col justify-between bg-gradient-to-b from-white via-[#F9FBFF] to-[#F4F7FF] px-5 pt-7 pb-5 sm:pt-8 sm:pb-6"
    >
      {/* Calligraphic Tagline Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-4"
      >
        <h2 className="font-arabic-calligraphy text-[#0B2265] text-[30px] sm:text-[33px] leading-[1.3] font-bold">
          <span className="block">{BRAND_CONFIG.taglineLine1Ar}</span>
          <span className="block">{BRAND_CONFIG.taglineLine2Ar}</span>
        </h2>
      </motion.div>

      {/* Social Media Dock — 4 soft ice-blue squircle tiles in LTR visual order matching mockup */}
      <div
        dir="ltr"
        className="flex items-center justify-center gap-3 mb-5"
      >
        {SOCIAL_LINKS.map((item, idx) => (
          <motion.a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileTap={{ scale: 0.94 }}
            className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-[15px] bg-[#EEF3FF] ring-1 ring-inset ring-white/95 shadow-[0_10px_24px_-10px_rgba(11,34,101,0.14)] flex items-center justify-center text-[#0B2265] transition-all duration-200 hover:bg-[#E4ECFF] hover:ring-2 hover:ring-[#0052FF]/35 hover:text-[#0052FF] hover:shadow-[0_14px_28px_-10px_rgba(0,82,255,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
          >
            {renderSocialIcon(item.id)}
          </motion.a>
        ))}
      </div>

      {/* 2x2 RTL Category Bento Grid: مراتب | مفروشات | مقارنة | الفيديوهات */}
      <div dir="rtl" className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((category, idx) => (
          <motion.button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            aria-label={`استعراض قسم ${category.titleAr}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.12 + idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] text-right cursor-pointer ring-1 ring-inset ring-white/90 shadow-[0_14px_32px_-12px_rgba(11,34,101,0.12)] transition-shadow duration-300 hover:shadow-[0_20px_38px_-12px_rgba(0,82,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
            style={{
              background:
                'linear-gradient(180deg, #F9FBFF 0%, #EEF3FF 58%, #E4ECFF 100%)',
            }}
          >
            {/* Distinct Category Artwork per Bento Tile */}
            {category.id === 'compare' ? (
              <div className="relative w-full h-[112px] sm:h-[120px] overflow-hidden bg-gradient-to-br from-[#F4F7FF] via-[#E9F0FF] to-[#DCE7FF] px-2.5 pt-2 flex items-center justify-center">
                <div className="relative w-full h-[90px] sm:h-[96px] flex items-center justify-center gap-1.5">
                  <div className="relative w-[46%] h-[76px] sm:h-[82px] rounded-[11px] overflow-hidden bg-white ring-1 ring-[#0052FF]/20 shadow-sm -rotate-3 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-[1.03]">
                    <StudioImage
                      src={BRAND_ASSETS.compareRightDiagram}
                      alt="مقارنة طبقات وايت بير"
                      sizes="96px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="relative w-[46%] h-[76px] sm:h-[82px] rounded-[11px] overflow-hidden bg-white ring-1 ring-[#0052FF]/20 shadow-sm rotate-3 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-[1.03]">
                    <StudioImage
                      src={BRAND_ASSETS.compareLeftDiagram}
                      alt="مقارنة طبقات أمريكان هاوس"
                      sizes="96px"
                      className="object-contain p-1"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute z-10 w-8 h-8 rounded-full text-white shadow-[0_6px_16px_rgba(0,82,255,0.45)] flex items-center justify-center ring-2 ring-white transition-transform duration-200 group-hover:scale-110"
                    style={{
                      background:
                        'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                    }}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#E8EFFF] to-transparent"
                />
              </div>
            ) : category.id === 'videos' ? (
              <div
                className="relative w-full h-[112px] sm:h-[120px] overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #0B2265 0%, #0038CC 58%, #0052FF 100%)',
                }}
              >
                <div className="absolute inset-0 opacity-25 mix-blend-luminosity transition-transform duration-300 group-hover:scale-105">
                  <StudioImage
                    src={BRAND_ASSETS.heroBed}
                    alt={category.titleAr}
                    sizes="(max-width: 430px) 46vw, 190px"
                    className="object-cover object-center"
                  />
                </div>
                <span className="absolute top-2 right-2.5 z-10 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold">
                  قريباً
                </span>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center z-10"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#0052FF] shadow-[0_10px_24px_rgba(0,0,0,0.28)] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                    <Play className="w-4 h-4 fill-[#0052FF] ml-0.5" />
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#0B2265]/40 to-transparent"
                />
              </div>
            ) : (
              /* Floating studio product shot for مراتب & مفروشات */
              <div className="relative w-full h-[112px] sm:h-[120px] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.04]">
                  <StudioImage
                    src={category.image}
                    alt={category.titleAr}
                    sizes="(max-width: 430px) 46vw, 190px"
                    className="object-cover object-center"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#E8EFFF] via-[#E8EFFF]/65 to-transparent"
                />
              </div>
            )}

            {/* Bottom bar: Icon + Arabic title on right, circular arrow button on left */}
            <div className="relative z-10 flex items-center justify-between gap-1.5 px-3 pb-3 pt-1">
              <span className="flex items-center gap-1.5 font-arabic-ui font-bold text-[12.5px] sm:text-[13px] text-[#0B2265] leading-tight">
                {renderCategoryIcon(category.id)}
                <span>{category.titleAr}</span>
              </span>
              <span
                aria-hidden="true"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#0B2265] shadow-[0_4px_12px_rgba(11,34,101,0.12)] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#0052FF] group-hover:text-white group-hover:scale-105"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.4]" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Quiet Luxury Footer / Direct WhatsApp Contact */}
      <div className="mt-5 pt-4 border-t border-[#0B2265]/8 flex flex-col items-center gap-2.5 text-center">
        <a
          href={quickWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-white text-[13px] font-semibold shadow-[0_10px_24px_-8px_rgba(0,82,255,0.45)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
          }}
        >
          <MessageCircle className="w-4 h-4" />
          <span>{BRAND_CONFIG.whatsappCtaLabelAr}</span>
        </a>
        <div className="flex items-center gap-2 text-xs text-[#0B2265]/60">
          <a
            href={BRAND_CONFIG.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="font-brand-en tracking-wide hover:text-[#0052FF] transition-colors"
          >
            americanhouse.life
          </a>
          <span aria-hidden="true">·</span>
          <span>AMERICAN HOUSE</span>
        </div>
      </div>
    </section>
  );
}
