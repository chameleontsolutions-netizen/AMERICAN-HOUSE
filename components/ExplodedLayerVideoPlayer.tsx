'use client';

import { useEffect, useState } from 'react';
import {
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONFIG } from '@/lib/catalog-data';
import { buildWhatsAppOrderUrl } from '@/lib/catalog-logic';
import type {
  LayerVisualKind,
  MattressLayerSpec,
  ProductItem,
} from '@/lib/catalog-types';
import { StudioImage } from './StudioImage';

interface ExplodedLayerVideoPlayerProps {
  product: ProductItem;
}

const LAYER_STYLES: Record<
  LayerVisualKind,
  {
    bg: string;
    edge: string;
    text: string;
    heightPx: number;
    badge: string;
  }
> = {
  'fabric-top': {
    bg: 'linear-gradient(135deg, #FFFFFF 0%, #EDF3FF 100%)',
    edge: '#C7D8FF',
    text: '#0B2265',
    heightPx: 26,
    badge: 'نسيج خارجي',
  },
  fiber: {
    bg: 'linear-gradient(135deg, #F8FAFF 0%, #E7EEFF 100%)',
    edge: '#D5E2FF',
    text: '#0B2265',
    heightPx: 22,
    badge: 'فايبر',
  },
  interlining: {
    bg: 'linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 100%)',
    edge: '#CBD5E1',
    text: '#334155',
    heightPx: 16,
    badge: 'عازل',
  },
  'pillow-top': {
    bg: 'linear-gradient(135deg, #FFFFFF 0%, #DCE8FF 100%)',
    edge: '#93B4FF',
    text: '#0B2265',
    heightPx: 30,
    badge: 'بيلوتوب',
  },
  'memory-foam': {
    bg: 'linear-gradient(135deg, #FEF9EC 0%, #F5E6C8 100%)',
    edge: '#E2C996',
    text: '#6B4E1B',
    heightPx: 28,
    badge: 'ميموري فوم',
  },
  foam: {
    bg: 'linear-gradient(135deg, #EEF4FF 0%, #D9E5FF 100%)',
    edge: '#AFC7FF',
    text: '#0B2265',
    heightPx: 24,
    badge: 'إسفنج عالي الكثافة',
  },
  rebond: {
    bg: 'linear-gradient(135deg, #E2E8F0 0%, #CBD5E1 100%)',
    edge: '#94A3B8',
    text: '#1E293B',
    heightPx: 28,
    badge: 'ريبوند طبي',
  },
  felt: {
    bg: 'linear-gradient(135deg, #334155 0%, #1E293B 100%)',
    edge: '#0F172A',
    text: '#FFFFFF',
    heightPx: 18,
    badge: 'لباد معالج',
  },
  'springs-bonnell': {
    bg: 'linear-gradient(135deg, #1E3A8A 0%, #0B2265 100%)',
    edge: '#0052FF',
    text: '#FFFFFF',
    heightPx: 40,
    badge: 'سوست متصلة',
  },
  'springs-pocket': {
    bg: 'linear-gradient(135deg, #0052FF 0%, #0B2265 100%)',
    edge: '#60A5FA',
    text: '#FFFFFF',
    heightPx: 40,
    badge: 'سوست منفصلة',
  },
  cotton: {
    bg: 'linear-gradient(135deg, #FFFDF7 0%, #F5EFE2 100%)',
    edge: '#DFD2B8',
    text: '#5C4A28',
    heightPx: 22,
    badge: 'قطن 100%',
  },
  'fabric-bottom': {
    bg: 'linear-gradient(135deg, #F1F5FF 0%, #DCE7FF 100%)',
    edge: '#0B2265',
    text: '#0B2265',
    heightPx: 22,
    badge: 'الطبقة السفلية',
  },
};

type AnimationPhase = 'assembled' | 'exploded';

export function ExplodedLayerVideoPlayer({
  product,
}: ExplodedLayerVideoPlayerProps) {
  const layers = product.explodedLayers ?? [];
  const [viewMode, setViewMode] = useState<'animated' | 'diagram'>('animated');
  const [isPlaying, setIsPlaying] = useState(true);
  const [holdExploded, setHoldExploded] = useState(false);
  const [phase, setPhase] = useState<AnimationPhase>('exploded');
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(
    layers[0]?.id ?? null
  );

  // Discrete phase transitions (every 2.6s) — zero layout thrashing, GPU transform only
  useEffect(() => {
    if (viewMode !== 'animated' || !isPlaying || holdExploded) return;
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev === 'exploded' ? 'assembled' : 'exploded'));
    }, 2600);
    return () => window.clearInterval(timer);
  }, [viewMode, isPlaying, holdExploded]);

  const isExploded = holdExploded || phase === 'exploded';
  const selectedLayer: MattressLayerSpec | undefined =
    layers.find((l) => l.id === selectedLayerId) ?? layers[0];

  const phaseLabel = holdExploded
    ? 'وضع الفحص الحر للطبقات'
    : isExploded
      ? 'العرض التفكيكي للطبقات الداخلية'
      : 'الشكل المجمّع للمرتبة';

  const whatsappUrl = buildWhatsAppOrderUrl({
    whatsappNumber: BRAND_CONFIG.whatsappNumber,
    productNameAr: product.nameAr,
  });

  const centerIdx = (layers.length - 1) / 2;

  return (
    <div dir="rtl" className="flex flex-col gap-3.5">
      {product.explodedDiagramImage && (
        <div
          role="tablist"
          aria-label="نمط عرض الطبقات"
          className="grid grid-cols-2 gap-1.5 rounded-full bg-[#EEF3FF] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'animated'}
            onClick={() => setViewMode('animated')}
            className={`min-h-[38px] px-3 rounded-full text-[12px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'animated'
                ? 'bg-white text-[#0B2265] shadow-sm'
                : 'text-[#0B2265]/70 hover:text-[#0B2265]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#0052FF]" />
            <span>العرض المتحرك 3D</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'diagram'}
            onClick={() => setViewMode('diagram')}
            className={`min-h-[38px] px-3 rounded-full text-[12px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'diagram'
                ? 'bg-white text-[#0B2265] shadow-sm'
                : 'text-[#0B2265]/70 hover:text-[#0B2265]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#0052FF]" />
            <span>مخطط الطبقات (صورة)</span>
          </button>
        </div>
      )}

      {viewMode === 'diagram' && product.explodedDiagramImage ? (
        <div className="rounded-[24px] overflow-hidden border border-[#DCE6FF] bg-[#F6F8FC] p-2">
          <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden">
            <StudioImage
              src={product.explodedDiagramImage}
              alt={`مخطط الطبقات الداخلية — ${product.nameAr}`}
              sizes="390px"
              className="object-contain"
            />
          </div>
        </div>
      ) : (
      /* Animated 3D Isometric Exploded Stage */
      <div
        className="relative rounded-[24px] overflow-hidden border border-[#DCE6FF] px-4 pt-4 pb-5"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, #FFFFFF 0%, #EEF3FF 68%, #E1EBFF 100%)',
        }}
      >
        {/* Top Stage HUD */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0B2265]">
            <Layers className="w-3.5 h-3.5 text-[#0052FF]" />
            <span>{phaseLabel}</span>
          </div>
          <span className="font-brand-en text-[11px] font-bold text-[#0052FF] tabular-nums">
            {holdExploded ? '3D HOLD' : isExploded ? 'EXPLODED VIEW' : 'ASSEMBLED'}
          </span>
        </div>

        {/* Isometric Layer Stack — GPU transform translateY only */}
        <div
          className="relative flex flex-col items-center justify-center py-6"
          style={{
            minHeight: `${Math.max(300, layers.length * 40 + 60)}px`,
            perspective: '900px',
          }}
        >
          <div className="w-full max-w-[300px] flex flex-col items-center gap-1">
            {layers.map((layer, index) => {
              const style = LAYER_STYLES[layer.kind];
              const isSelected = selectedLayer?.id === layer.id;
              const isSpring =
                layer.kind === 'springs-bonnell' ||
                layer.kind === 'springs-pocket';

              const targetY = isExploded ? (index - centerIdx) * 14 : 0;

              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  animate={{
                    y: targetY,
                    scale: isSelected ? 1.03 : 1,
                  }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-label={`الطبقة ${layer.order}: ${layer.titleAr}`}
                  className={`relative w-full rounded-[12px] px-3 flex items-center justify-between text-right cursor-pointer transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] ${
                    isSelected
                      ? 'ring-2 ring-[#0052FF] shadow-[0_10px_24px_-6px_rgba(0,82,255,0.35)]'
                      : 'shadow-[0_6px_14px_-6px_rgba(11,34,101,0.2)]'
                  }`}
                  style={{
                    height: `${style.heightPx}px`,
                    background: style.bg,
                    borderBottom: `4px solid ${style.edge}`,
                    color: style.text,
                    transform: 'rotateX(12deg)',
                  }}
                >
                  {isSpring && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 inset-y-1 flex items-center justify-around opacity-40"
                    >
                      {Array.from({ length: 8 }).map((_, coilIdx) => (
                        <span
                          key={coilIdx}
                          className={`h-full ${
                            layer.kind === 'springs-pocket'
                              ? 'w-3 rounded-full border border-white/80 bg-white/15'
                              : 'w-2.5 border-x border-white/80 rounded-sm'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  <span className="relative z-10 text-[10.5px] font-bold truncate">
                    {layer.order}. {layer.titleAr}
                  </span>
                  <span className="relative z-10 text-[9.5px] font-semibold opacity-80 whitespace-nowrap shrink-0">
                    {style.badge}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setHoldExploded(false);
                setIsPlaying((prev) => !prev);
              }}
              aria-label={isPlaying && !holdExploded ? 'إيقاف مؤقت' : 'تشغيل'}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-white text-[#0B2265] text-[12px] font-bold shadow-sm flex items-center gap-1.5 hover:bg-[#0052FF] hover:text-white transition-colors cursor-pointer"
            >
              {isPlaying && !holdExploded ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>إيقاف</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>تشغيل</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setHoldExploded(false);
                setPhase('assembled');
                window.setTimeout(() => setPhase('exploded'), 250);
                setIsPlaying(true);
              }}
              aria-label="إعادة العرض"
              className="min-h-[40px] w-10 rounded-full bg-white text-[#0B2265] shadow-sm flex items-center justify-center hover:bg-[#EEF3FF] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setHoldExploded((prev) => !prev)}
            aria-pressed={holdExploded}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
              holdExploded
                ? 'bg-[#0B2265] text-white'
                : 'bg-white text-[#0B2265] hover:bg-[#EEF3FF]'
            }`}
          >
            {holdExploded ? 'إلغاء تثبيت التفكيك' : 'تثبيت التفكيك للفحص'}
          </button>
        </div>
      </div>
      )}

      {/* Active Layer Detail Card (animated mode) or Spec Summary (diagram mode) */}
      {viewMode === 'diagram' ? (
        <div className="rounded-[18px] bg-white border border-[#EEF3FF] p-3.5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold text-[#0B2265]">
            <span>الارتفاع: {product.heightCm} سم</span>
            <span className="text-[#0052FF]">{product.coreTypeAr}</span>
            <span>ضمان {product.warrantyYears} سنوات</span>
          </div>
        </div>
      ) : (
        selectedLayer && (
          <div className="rounded-[18px] bg-white border border-[#EEF3FF] p-3.5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[12px] font-bold text-[#0052FF]">
                الطبقة {selectedLayer.order} من {layers.length}
              </span>
              <span className="text-[11px] font-semibold text-[#0B2265]/55">
                اضغط على أي طبقة للتفاصيل
              </span>
            </div>
            <h4 className="font-bold text-[15px] text-[#0B2265]">
              {selectedLayer.titleAr}
            </h4>
            <p className="mt-1 text-[12.5px] text-[#0B2265]/75 leading-relaxed">
              {selectedLayer.detailAr}
            </p>
          </div>
        )
      )}

      {/* Direct WhatsApp CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[46px] px-5 py-2.5 rounded-full text-white text-[13px] font-bold flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(0,82,255,0.45)]"
        style={{
          background: 'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
        }}
      >
        <MessageCircle className="w-4 h-4" />
        <span>طلب {product.nameAr} عبر واتساب</span>
      </a>
    </div>
  );
}
