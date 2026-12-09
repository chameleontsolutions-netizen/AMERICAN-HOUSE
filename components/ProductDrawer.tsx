'use client';

import { useEffect, useState } from 'react';
import { Check, ExternalLink, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CONFIG } from '@/lib/catalog-data';
import {
  buildWhatsAppOrderUrl,
  formatPriceEGP,
  getDefaultColor,
  getDefaultSize,
  resolveSelectedPrice,
} from '@/lib/catalog-logic';
import type { ProductItem } from '@/lib/catalog-types';
import { StudioImage } from './StudioImage';

interface ProductDrawerProps {
  product: ProductItem | null;
  initialSizeLabel?: string;
  initialColorId?: string;
  onClose: () => void;
}

function ProductDrawerSheet({
  product,
  initialSizeLabel,
  initialColorId,
  onClose,
}: {
  product: ProductItem;
  initialSizeLabel?: string;
  initialColorId?: string;
  onClose: () => void;
}) {
  const [selectedSize, setSelectedSize] = useState<string>(
    () => initialSizeLabel ?? getDefaultSize(product).label
  );
  const [selectedColorId, setSelectedColorId] = useState<string | undefined>(
    () => initialColorId ?? getDefaultColor(product)?.id
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const activeSizeObj =
    product.sizes.find((s) => s.label === selectedSize) ??
    getDefaultSize(product);
  const activeColorObj = product.colors?.find((c) => c.id === selectedColorId);
  const currentPrice = resolveSelectedPrice(product, activeSizeObj.label);
  const isShowcase = product.category === 'mattresses';

  const whatsappUrl = buildWhatsAppOrderUrl({
    whatsappNumber: BRAND_CONFIG.whatsappNumber,
    productNameAr: product.nameAr,
    sizeDimensions: activeSizeObj.dimensions,
    colorNameAr: activeColorObj?.nameAr,
    price: currentPrice,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.nameAr}
      className="fixed inset-0 z-50 flex items-end justify-center"
    >
      {/* Dimmed backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#0B2265]/40 backdrop-blur-[3px]"
      />

      {/* iOS-Style Bottom Sheet */}
      <motion.div
        dir="rtl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{
          type: 'spring',
          damping: 32,
          stiffness: 340,
          mass: 0.9,
        }}
        className="relative z-10 w-full max-w-[430px] max-h-[88dvh] bg-white rounded-t-[30px] shadow-[0_-20px_50px_rgba(11,34,101,0.22)] flex flex-col overflow-hidden"
      >
        {/* Drag Handle + Close Button */}
        <div className="relative pt-3 pb-2 px-5 flex items-center justify-between shrink-0">
          <div className="w-11" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="w-10 h-1.5 rounded-full bg-[#0B2265]/15"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل المنتج"
            className="w-11 h-11 rounded-full bg-[#F4F7FF] text-[#0B2265] flex items-center justify-center hover:bg-[#EEF3FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
          {/* Product Studio Preview */}
          <div
            className={`relative w-full rounded-[22px] overflow-hidden mb-4 border border-[#EEF3FF] ${
              isShowcase ? 'aspect-[4/3] bg-[#F6F8FC]' : 'h-[196px]'
            }`}
            style={
              isShowcase
                ? undefined
                : {
                    background:
                      product.imageFit === 'contain'
                        ? '#FFFFFF'
                        : 'linear-gradient(180deg, #F4F7FF 0%, #EAF0FF 100%)',
                  }
            }
          >
            <StudioImage
              src={
                isShowcase
                  ? (product.explodedDiagramImage ?? product.image)
                  : product.image
              }
              alt={product.nameAr}
              sizes="390px"
              className={
                isShowcase
                  ? 'object-contain'
                  : product.imageFit === 'contain'
                    ? 'object-contain p-3'
                    : 'object-cover object-center'
              }
            />
          </div>

          {/* Title & Optional Price */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-brand-en text-[11px] font-semibold tracking-wider text-[#0052FF]">
                {product.englishCode}
              </span>
              <h2 className="font-arabic-ui font-bold text-[20px] text-[#0B2265] leading-snug">
                {product.nameAr}
              </h2>
            </div>
            {!isShowcase && typeof currentPrice === 'number' && (
              <span className="font-bold text-[20px] text-[#0B2265] tabular-nums shrink-0 pt-2">
                {formatPriceEGP(currentPrice)}
              </span>
            )}
          </div>

          <p className="mt-2 text-[13px] text-[#0B2265]/75 leading-relaxed">
            {product.taglineAr}
          </p>

          {/* Size Selector */}
          <div className="mt-5">
            <span className="block text-[12px] font-bold text-[#0B2265] mb-2">
              {isShowcase ? 'المقاسات المتاحة للموديل:' : 'المقاس المتاح:'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {product.sizes.map((size) => {
                const isSelected = activeSizeObj.label === size.label;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSize(size.label)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-[12px] font-semibold border transition-all flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] ${
                      isSelected
                        ? 'bg-[#0B2265] text-white border-[#0B2265] shadow-sm'
                        : 'bg-[#F8FAFF] text-[#0B2265] border-[#EEF3FF] hover:bg-[#EEF3FF]'
                    }`}
                  >
                    <span className="truncate">{size.dimensions}</span>
                    {!isShowcase && typeof size.price === 'number' && (
                      <span className="tabular-nums opacity-85 shrink-0">
                        {formatPriceEGP(size.price)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-4">
              <span className="block text-[12px] font-bold text-[#0B2265] mb-2">
                اللون المختار:{' '}
                <span className="font-normal text-[#0052FF]">
                  {activeColorObj?.nameAr}
                </span>
              </span>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isPicked = activeColorObj?.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColorId(color.id)}
                      aria-label={color.nameAr}
                      aria-pressed={isPicked}
                      className={`w-9 h-9 rounded-full border transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] ${
                        isPicked
                          ? 'ring-2 ring-[#0052FF] ring-offset-2 scale-105 border-[#0B2265]/25'
                          : 'border-[#0B2265]/20'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Specifications List */}
          <div className="mt-5 pt-4 border-t border-[#EEF3FF]">
            <h3 className="text-[13px] font-bold text-[#0B2265] mb-2.5">
              المواصفات والخامات المعتمدة
            </h3>
            <ul className="space-y-2">
              {product.specsAr.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-2 text-[12.5px] text-[#0B2265]/80 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#0052FF] shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pinned Bottom Action Bar */}
        <div className="px-5 pt-3 pb-5 bg-white border-t border-[#EEF3FF] flex flex-col gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-5 py-3 rounded-full text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-[0_12px_28px_-8px_rgba(0,82,255,0.5)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
            }}
          >
            <MessageCircle className="w-5 h-5" />
            <span>
              {isShowcase ? 'طلب عبر واتساب' : 'اطلب الآن عبر واتساب'}
            </span>
            {!isShowcase && typeof currentPrice === 'number' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {formatPriceEGP(currentPrice)}
                </span>
              </>
            )}
          </a>

          <a
            href={product.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[40px] rounded-full text-[12.5px] font-semibold text-[#0B2265]/75 hover:text-[#0052FF] hover:bg-[#F4F7FF] flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>عرض المنتج على الموقع الرسمي</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function ProductDrawer({
  product,
  initialSizeLabel,
  initialColorId,
  onClose,
}: ProductDrawerProps) {
  return (
    <AnimatePresence>
      {product && (
        <ProductDrawerSheet
          key={`${product.id}-${initialSizeLabel ?? ''}-${initialColorId ?? ''}`}
          product={product}
          initialSizeLabel={initialSizeLabel}
          initialColorId={initialColorId}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
