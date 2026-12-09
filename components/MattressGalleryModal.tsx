'use client';

import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CONFIG } from '@/lib/catalog-data';
import { buildWhatsAppOrderUrl } from '@/lib/catalog-logic';
import type { ProductItem } from '@/lib/catalog-types';
import { ExplodedLayerVideoPlayer } from './ExplodedLayerVideoPlayer';
import { StudioImage } from './StudioImage';

interface MattressMediaModalProps {
  product: ProductItem | null;
  mode: 'gallery' | 'video' | null;
  onClose: () => void;
}

function MattressMediaContent({
  product,
  mode,
  onClose,
}: {
  product: ProductItem;
  mode: 'gallery' | 'video';
  onClose: () => void;
}) {
  const images = product.gallery?.length ? product.gallery : [product.image];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const whatsappUrl = buildWhatsAppOrderUrl({
    whatsappNumber: BRAND_CONFIG.whatsappNumber,
    productNameAr: product.nameAr,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        mode === 'video'
          ? `فيديو الطبقات — ${product.nameAr}`
          : `صور ${product.nameAr}`
      }
      className="fixed inset-0 z-50 flex items-end justify-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#0B2265]/45 backdrop-blur-[3px]"
      />

      <motion.div
        dir="rtl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 32, stiffness: 340 }}
        className="relative z-10 w-full max-w-[430px] max-h-[90dvh] bg-white rounded-t-[30px] shadow-[0_-20px_50px_rgba(11,34,101,0.24)] flex flex-col overflow-hidden"
      >
        <div className="pt-3 pb-2 px-5 flex items-center justify-between border-b border-[#EEF3FF] shrink-0">
          <div>
            <span className="font-brand-en text-[11px] font-semibold text-[#0052FF]">
              {product.englishCode}
            </span>
            <h2 className="font-bold text-[17px] text-[#0B2265]">
              {mode === 'video'
                ? `فيديو الطبقات — ${product.nameAr}`
                : `معرض صور ${product.nameAr}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-11 h-11 rounded-full bg-[#F4F7FF] text-[#0B2265] flex items-center justify-center hover:bg-[#EEF3FF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 no-scrollbar">
          {mode === 'video' ? (
            <ExplodedLayerVideoPlayer product={product} />
          ) : (
            <div className="flex flex-col gap-3.5">
              <div
                className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden border border-[#EEF3FF]"
                style={{
                  background: '#F6F8FC',
                }}
              >
                <StudioImage
                  src={images[activeIndex]}
                  alt={`${product.nameAr} — صورة ${activeIndex + 1}`}
                  sizes="390px"
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-2 px-1">
                {images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + images.length) % images.length
                      )
                    }
                    aria-label="الصورة السابقة"
                    className="w-9 h-9 rounded-full bg-[#EEF3FF] text-[#0B2265] flex items-center justify-center cursor-pointer hover:bg-[#0052FF] hover:text-white transition-colors shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="w-9 shrink-0" />
                )}

                <p className="text-center text-[12px] font-semibold text-[#0B2265]/80">
                  {activeIndex === 0 && product.explodedDiagramImage
                    ? 'مخطط تفكيك الطبقات الداخلية والمواصفات (3D)'
                    : `صورة المنتج — ${product.nameAr}`}
                </p>

                {images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % images.length)
                    }
                    aria-label="الصورة التالية"
                    className="w-9 h-9 rounded-full bg-[#EEF3FF] text-[#0B2265] flex items-center justify-center cursor-pointer hover:bg-[#0052FF] hover:text-white transition-colors shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="w-9 shrink-0" />
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div
                  className={`grid gap-2.5 ${
                    images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`عرض صورة ${idx + 1}`}
                      className={`relative aspect-[4/3] rounded-[14px] overflow-hidden border-2 bg-[#F6F8FC] cursor-pointer transition-all ${
                        activeIndex === idx
                          ? 'border-[#0052FF] ring-2 ring-[#0052FF]/20'
                          : 'border-[#EEF3FF] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <StudioImage
                        src={img}
                        alt={`${product.nameAr} مصغر ${idx + 1}`}
                        sizes="160px"
                        className="object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-5 py-2.5 rounded-full text-white text-[13px] font-bold flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(0,82,255,0.45)]"
                style={{
                  background:
                    'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>طلب {product.nameAr} عبر واتساب</span>
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function MattressMediaModal({
  product,
  mode,
  onClose,
}: MattressMediaModalProps) {
  return (
    <AnimatePresence>
      {product && mode && (
        <MattressMediaContent
          key={`${product.id}-${mode}`}
          product={product}
          mode={mode}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
