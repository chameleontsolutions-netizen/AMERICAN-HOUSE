'use client';

import {
  ChevronRight,
  Facebook,
  Globe,
  Instagram,
  MessageCircle,
  Music2,
  Play,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND_CONFIG,
  CATEGORIES,
  SOCIAL_LINKS,
} from '@/lib/catalog-data';
import type { CategoryId, SocialPlatform } from '@/lib/catalog-types';
import { StudioImage } from './StudioImage';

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
      className="relative w-full min-h-[100dvh] md:min-h-[min(890px,93dvh)] flex flex-col justify-between bg-gradient-to-b from-white via-[#F9FBFF] to-[#F4F7FF] px-5 pt-11 pb-8"
    >
      {/* Calligraphic Tagline Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-7"
      >
        <h2 className="font-arabic-calligraphy text-[#0B2265] text-[36px] leading-[1.35] font-bold">
          <span className="block">{BRAND_CONFIG.taglineLine1Ar}</span>
          <span className="block">{BRAND_CONFIG.taglineLine2Ar}</span>
        </h2>
      </motion.div>

      {/* Social Media Dock — 4 soft ice-blue squircle tiles in LTR visual order matching mockup */}
      <div
        dir="ltr"
        className="flex items-center justify-center gap-3.5 mb-8"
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
            className="w-[62px] h-[62px] rounded-[16px] bg-[#EEF3FF] ring-1 ring-inset ring-white/95 shadow-[0_10px_24px_-10px_rgba(11,34,101,0.14)] flex items-center justify-center text-[#0B2265] transition-all duration-200 hover:bg-[#E4ECFF] hover:ring-2 hover:ring-[#0052FF]/35 hover:text-[#0052FF] hover:shadow-[0_14px_28px_-10px_rgba(0,82,255,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
          >
            {renderSocialIcon(item.id)}
          </motion.a>
        ))}
      </div>

      {/* 2x2 RTL Category Bento Grid: مراتب | مفروشات | مقارنة | فيديوهات المواصفات */}
      <div dir="rtl" className="grid grid-cols-2 gap-3.5">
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
            className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] text-right cursor-pointer ring-1 ring-inset ring-white/90 shadow-[0_14px_32px_-12px_rgba(11,34,101,0.12)] transition-shadow duration-300 hover:shadow-[0_20px_38px_-12px_rgba(0,82,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
            style={{
              background:
                'linear-gradient(180deg, #F9FBFF 0%, #EEF3FF 58%, #E4ECFF 100%)',
            }}
          >
            {/* Floating studio product shot with soft bottom mist fade */}
            <div className="relative w-full h-[134px] overflow-hidden">
              <div className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.04]">
                <StudioImage
                  src={category.image}
                  alt={category.titleAr}
                  sizes="(max-width: 430px) 46vw, 190px"
                  className="object-cover object-center"
                />
              </div>

              {category.isVideoTile && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center z-10"
                >
                  <span className="w-10 h-10 rounded-full bg-white/92 text-[#0052FF] shadow-[0_8px_20px_rgba(11,34,101,0.2)] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                    <Play className="w-4 h-4 fill-[#0052FF] ml-0.5" />
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#E8EFFF] via-[#E8EFFF]/65 to-transparent"
              />
            </div>

            {/* Bottom bar: Arabic title on right, circular arrow button on left */}
            <div className="relative z-10 flex items-center justify-between gap-1.5 px-3 pb-3.5 pt-1">
              <span className="font-arabic-ui font-bold text-[12.5px] sm:text-[13px] text-[#0B2265] leading-tight">
                {category.titleAr}
              </span>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-white text-[#0B2265] shadow-[0_4px_12px_rgba(11,34,101,0.12)] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#0052FF] group-hover:text-white group-hover:scale-105"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.4]" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Quiet Luxury Footer / Direct WhatsApp Contact */}
      <div className="mt-8 pt-6 border-t border-[#0B2265]/8 flex flex-col items-center gap-3 text-center">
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
