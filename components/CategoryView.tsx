'use client';

import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Droplets,
  Images,
  Layers,
  MessageCircle,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONFIG, CATEGORIES, PRODUCTS } from '@/lib/catalog-data';
import {
  buildWhatsAppOrderUrl,
  countMattressesByBrand,
  filterMattressesByBrandAndSpec,
  filterProducts,
  formatPriceEGP,
  getDefaultColor,
  getDefaultSize,
  resolveSelectedPrice,
  type MattressBrandLine,
} from '@/lib/catalog-logic';
import type { CategoryId, ProductItem } from '@/lib/catalog-types';
import { ComparisonView } from './ComparisonView';
import { StudioImage } from './StudioImage';

interface CategoryViewProps {
  categoryId: CategoryId;
  onBack: () => void;
  onOpenProduct: (
    product: ProductItem,
    initialSizeLabel?: string,
    initialColorId?: string
  ) => void;
  onOpenMattressMedia: (product: ProductItem, mode: 'gallery' | 'video') => void;
}

export function CategoryView({
  categoryId,
  onBack,
  onOpenProduct,
  onOpenMattressMedia,
}: CategoryViewProps) {
  const category =
    CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];
  const [selectedBrand, setSelectedBrand] =
    useState<MattressBrandLine>('american-house');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(
    {}
  );

  const mattresses = PRODUCTS.filter((p) => p.category === 'mattresses');
  const brandCounts = countMattressesByBrand(PRODUCTS);

  const visibleProducts =
    categoryId === 'mattresses'
      ? filterMattressesByBrandAndSpec(PRODUCTS, selectedBrand, activeFilter)
      : categoryId === 'beddings'
        ? filterProducts(PRODUCTS, 'beddings', activeFilter)
        : [];

  const availableFilters =
    categoryId === 'mattresses'
      ? category.filters.filter(
          (chip) =>
            chip.key === 'all' ||
            filterMattressesByBrandAndSpec(PRODUCTS, selectedBrand, chip.key)
              .length > 0
        )
      : category.filters;

  const handleSelectBrand = (brand: MattressBrandLine) => {
    setSelectedBrand(brand);
    setActiveFilter('all');
  };

  const handleColorSelect = (productId: string, colorId: string) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: colorId }));
  };

  const countLabel =
    categoryId === 'compare'
      ? `${mattresses.length} موديلات`
      : categoryId === 'videos'
        ? 'قريباً'
        : `${visibleProducts.length} موديلات`;

  return (
    <motion.div
      key={categoryId}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-full bg-[#F8FAFF] flex flex-col"
    >
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-30 bg-white/88 backdrop-blur-xl border-b border-[#0B2265]/8 px-5 pt-4 pb-2.5">
        <div
          dir="rtl"
          className={`flex items-center justify-between gap-3 ${
            category.filters.length > 0 ? 'mb-2.5' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="العودة إلى الرئيسية"
              className="w-11 h-11 rounded-full bg-white border border-[#EEF3FF] shadow-[0_6px_16px_-4px_rgba(11,34,101,0.12)] flex items-center justify-center text-[#0B2265] hover:bg-[#0052FF] hover:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
            <div className="min-w-0">
              <h1 className="font-arabic-ui font-bold text-[18px] text-[#0B2265] leading-tight truncate">
                {category.titleAr}
              </h1>
              <p className="text-[11px] text-[#0B2265]/60 truncate">
                {category.subtitleAr}
              </p>
            </div>
          </div>
          <span className="text-[12px] font-semibold text-[#0B2265]/55 tabular-nums whitespace-nowrap shrink-0">
            {countLabel}
          </span>
        </div>

        {/* Two Main Brand Categories for Mattresses: AMERICAN HOUSE & WHITE BEAR */}
        {categoryId === 'mattresses' && (
          <div
            dir="rtl"
            role="tablist"
            aria-label="أقسام المراتب الرئيسية"
            className="grid grid-cols-2 gap-2 mb-2.5"
          >
            {(
              [
                {
                  id: 'american-house' as const,
                  titleEn: 'AMERICAN HOUSE',
                  titleAr: 'أمريكان هاوس',
                  count: brandCounts['american-house'],
                },
                {
                  id: 'white-bear' as const,
                  titleEn: 'WHITE BEAR',
                  titleAr: 'وايت بير',
                  count: brandCounts['white-bear'],
                },
              ] as const
            ).map((brand) => {
              const isSelected = selectedBrand === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectBrand(brand.id)}
                  className={`min-h-[54px] px-3 py-2 rounded-[16px] text-right transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] ${
                    isSelected
                      ? 'text-white shadow-[0_10px_22px_-8px_rgba(0,82,255,0.5)]'
                      : 'bg-[#F4F7FF] text-[#0B2265] border border-[#DCE6FF] hover:bg-[#EEF3FF]'
                  }`}
                  style={
                    isSelected
                      ? {
                          background:
                            'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                        }
                      : undefined
                  }
                >
                  <span
                    className={`block font-brand-en text-[11.5px] font-bold tracking-wide leading-tight ${
                      isSelected ? 'text-white' : 'text-[#0052FF]'
                    }`}
                  >
                    {brand.titleEn}
                  </span>
                  <span className="mt-0.5 flex items-center justify-between gap-1 text-[11px] font-semibold">
                    <span className={isSelected ? 'text-white/90' : 'text-[#0B2265]'}>
                      {brand.titleAr}
                    </span>
                    <span
                      className={`tabular-nums text-[10.5px] ${
                        isSelected ? 'text-white/80' : 'text-[#0B2265]/55'
                      }`}
                    >
                      {brand.count} موديلات
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Horizontal Filter Chips */}
        {availableFilters.length > 0 && (
          <div
            dir="rtl"
            role="tablist"
            aria-label={`تصفية ${category.titleAr}`}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {availableFilters.map((chip) => {
              const isActive = activeFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(chip.key)}
                  className={`relative px-3 py-1.5 min-h-[36px] rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] ${
                    isActive
                      ? 'text-white'
                      : 'bg-[#EEF3FF] text-[#0B2265] hover:bg-[#E1EAFF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterIndicator"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full shadow-[0_6px_14px_-4px_rgba(0,82,255,0.45)]"
                      style={{
                        background:
                          'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                      }}
                    />
                  )}
                  <span className="relative z-10">{chip.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Body */}
      <div dir="rtl" className="p-4 pb-10 flex-1">
        {categoryId === 'compare' ? (
          <ComparisonView />
        ) : categoryId === 'videos' ? (
          /* ===================== VIDEOS COMING SOON VIEW ===================== */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[28px] bg-white p-7 text-center ring-1 ring-[#EEF3FF] shadow-[0_18px_40px_-16px_rgba(11,34,101,0.14)] flex flex-col items-center justify-center min-h-[380px]"
          >
            <div
              className="w-16 h-16 rounded-[22px] flex items-center justify-center mb-5 shadow-[0_12px_28px_-10px_rgba(0,82,255,0.35)]"
              style={{
                background: 'linear-gradient(135deg, #EEF3FF 0%, #DCE7FF 100%)',
              }}
            >
              <Play className="w-7 h-7 text-[#0052FF] fill-[#0052FF] ml-0.5" />
            </div>

            <h2 className="font-arabic-ui font-bold text-[26px] text-[#0B2265] leading-snug">
              قريباً
            </h2>
            <p className="mt-2.5 max-w-[290px] text-[13px] text-[#0B2265]/70 leading-relaxed">
              نعمل حالياً على تجهيز فيديوهات تفصيلية تعرض خامات وطبقات مراتب
              أمريكان هاوس ووايت بير بأعلى جودة.
            </p>

            <div className="mt-6 w-full max-w-[260px] flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  'مرحباً AMERICAN HOUSE، أرغب في الاستفسار عن تفاصيل ومواصفات المراتب.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-5 py-2.5 rounded-full text-white text-[13px] font-bold flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(0,82,255,0.45)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
                style={{
                  background:
                    'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل عبر الواتساب</span>
              </a>

              <button
                type="button"
                onClick={onBack}
                className="w-full min-h-[42px] px-5 py-2 rounded-full bg-[#EEF3FF] text-[#0B2265] text-[12.5px] font-bold hover:bg-[#E1EAFF] transition-colors cursor-pointer"
              >
                العودة إلى الأقسام
              </button>
            </div>
          </motion.div>
        ) : visibleProducts.length === 0 ? (
          <div className="rounded-[24px] bg-white p-8 text-center border border-[#EEF3FF] shadow-sm">
            <p className="text-[15px] font-bold text-[#0B2265] mb-2">
              لا توجد موديلات مطابقة لهذا الفلتر
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#0052FF] text-white text-[13px] font-semibold cursor-pointer"
            >
              عرض كل {category.titleAr}
            </button>
          </div>
        ) : categoryId === 'mattresses' ? (
          /* ===================== MATTRESSES: PURE SHOWCASE (NO PRICING / CART) ===================== */
          <div className="flex flex-col gap-4">
            {visibleProducts.map((product, idx) => {
              const whatsappUrl = buildWhatsAppOrderUrl({
                whatsappNumber: BRAND_CONFIG.whatsappNumber,
                productNameAr: product.nameAr,
              });

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[24px] bg-white ring-1 ring-[#EEF3FF] shadow-[0_14px_34px_-14px_rgba(11,34,101,0.12)] overflow-hidden"
                >
                  {/* Direct Exploded-Layers Diagram Header (without repetitive outer cover photo) */}
                  <button
                    type="button"
                    onClick={() => onOpenMattressMedia(product, 'gallery')}
                    aria-label={`عرض مخطط طبقات ${product.nameAr}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F6F8FC] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0052FF]"
                  >
                    <StudioImage
                      src={product.explodedDiagramImage ?? product.image}
                      alt={`مخطط الطبقات الداخلية — ${product.nameAr}`}
                      sizes="(max-width: 430px) 92vw, 390px"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Showcase Body */}
                  <div className="p-4 pt-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-brand-en text-[11px] font-semibold tracking-wider text-[#0052FF]">
                          {product.englishCode}
                        </span>
                        <h2 className="font-arabic-ui font-bold text-[18px] text-[#0B2265] leading-snug">
                          {product.nameAr}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="text-[11.5px] font-bold text-[#0052FF] hover:underline whitespace-nowrap shrink-0 pt-2 cursor-pointer"
                      >
                        كل المواصفات
                      </button>
                    </div>

                    <p className="mt-1.5 text-[12.5px] text-[#0B2265]/75 leading-relaxed">
                      {product.taglineAr}
                    </p>

                    {/* Unboxed Clean Spec Line */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold text-[#0B2265]/80">
                      <span>الارتفاع {product.heightCm} سم</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.firmnessAr}</span>
                      <span aria-hidden="true">·</span>
                      <span>ضمان {product.warrantyYears} سنوات</span>
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-[11.5px] text-[#0B2265]/65">
                      <Layers className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />
                      <span>
                        {product.layersCount} طبقات · {product.coreTypeAr}
                      </span>
                    </div>

                    {product.availableWidthsAr && (
                      <div className="mt-2 text-[11.5px] text-[#0B2265]/60">
                        المقاسات المتاحة: {product.availableWidthsAr.join(' · ')}
                      </div>
                    )}

                    {/* 3 Required Showcase Actions per Mattress Model: WhatsApp + Video + Images */}
                    <div className="mt-4 flex flex-col gap-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-full text-white text-[13px] font-bold flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(0,82,255,0.45)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
                        style={{
                          background:
                            'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                        }}
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>طلب عبر واتساب</span>
                      </a>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenMattressMedia(product, 'video')}
                          className="min-h-[42px] px-3 py-2 rounded-full bg-[#EEF3FF] text-[#0B2265] text-[12px] font-bold flex items-center justify-center gap-1.5 hover:bg-[#E1EAFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
                        >
                          <Play className="w-3.5 h-3.5 text-[#0052FF] fill-[#0052FF]" />
                          <span>فيديو الطبقات</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenMattressMedia(product, 'gallery')}
                          className="min-h-[42px] px-3 py-2 rounded-full bg-[#EEF3FF] text-[#0B2265] text-[12px] font-bold flex items-center justify-center gap-1.5 hover:bg-[#E1EAFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF]"
                        >
                          <Images className="w-3.5 h-3.5 text-[#0052FF]" />
                          <span>الصور</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* ===================== BEDDINGS (UNIFIED: COMFORTERS + PILLOWS + PROTECTORS) ===================== */
          <div className="flex flex-col gap-3.5">
            {visibleProducts.map((product, idx) => {
              const defaultSize = getDefaultSize(product);
              const activeColor =
                selectedColors[product.id] ?? getDefaultColor(product)?.id;
              const currentPrice = resolveSelectedPrice(
                product,
                defaultSize.label
              );

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[22px] bg-white ring-1 ring-[#EEF3FF] shadow-[0_12px_28px_-12px_rgba(11,34,101,0.12)] overflow-hidden"
                >
                  <div
                    className="relative h-[156px] w-full overflow-hidden"
                    style={{
                      background:
                        product.imageFit === 'contain'
                          ? '#FFFFFF'
                          : 'linear-gradient(180deg, #F4F7FF 0%, #EAF0FF 100%)',
                    }}
                  >
                    <StudioImage
                      src={product.image}
                      alt={product.nameAr}
                      sizes="(max-width: 430px) 92vw, 390px"
                      className={
                        product.imageFit === 'contain'
                          ? 'object-contain p-3'
                          : 'object-cover object-center'
                      }
                    />
                    {product.imageFit !== 'contain' && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"
                      />
                    )}

                    {product.bundleRibbonAr && (
                      <span
                        className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold text-white shadow-sm"
                        style={{
                          background:
                            'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                        }}
                      >
                        {product.bundleRibbonAr}
                      </span>
                    )}

                    {product.microBadgeAr && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-[#0B2265] text-[10.5px] font-semibold shadow-sm">
                        {product.microBadgeAr.includes('سوائل') ? (
                          <Droplets className="w-3 h-3 text-[#0052FF]" />
                        ) : (
                          <ShieldCheck className="w-3 h-3 text-[#0052FF]" />
                        )}
                        <span>{product.microBadgeAr}</span>
                      </span>
                    )}
                  </div>

                  <div className="p-4 pt-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {(product.seasonAr || product.loftOrPositionAr) && (
                          <span className="block text-[11px] font-semibold text-[#0052FF] mb-0.5">
                            {product.seasonAr
                              ? `${product.seasonAr} · ${product.pieceCountAr}`
                              : product.loftOrPositionAr}
                          </span>
                        )}
                        <h2 className="font-arabic-ui font-bold text-[16.5px] text-[#0B2265] leading-snug">
                          {product.nameAr}
                        </h2>
                      </div>
                      {typeof currentPrice === 'number' && (
                        <span className="font-bold text-[16px] text-[#0B2265] tabular-nums shrink-0 pt-1">
                          {formatPriceEGP(currentPrice)}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-[12px] text-[#0B2265]/70 leading-relaxed">
                      {product.taglineAr}
                    </p>

                    <div className="mt-3.5 flex items-center justify-between gap-3">
                      {product.colors && product.colors.length > 0 ? (
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-[#0B2265]/60">
                            الألوان:
                          </span>
                          {product.colors.map((color) => {
                            const isPicked = activeColor === color.id;
                            return (
                              <button
                                key={color.id}
                                type="button"
                                onClick={() =>
                                  handleColorSelect(product.id, color.id)
                                }
                                aria-label={`اختيار لون ${color.nameAr}`}
                                aria-pressed={isPicked}
                                className={`w-7 h-7 rounded-full border transition-transform cursor-pointer flex items-center justify-center ${
                                  isPicked
                                    ? 'ring-2 ring-[#0052FF] ring-offset-2 scale-105 border-[#0B2265]/20'
                                    : 'border-[#0B2265]/20 hover:scale-105'
                                }`}
                                style={{ backgroundColor: color.hex }}
                              />
                            );
                          })}
                        </div>
                      ) : (
                        <span className="text-[11.5px] font-semibold text-[#0B2265]/60">
                          {defaultSize.dimensions}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          onOpenProduct(product, defaultSize.label, activeColor)
                        }
                        className="min-h-[42px] px-4 py-2 rounded-full text-white text-[12px] font-bold flex items-center gap-1.5 shadow-[0_8px_20px_-6px_rgba(0,82,255,0.45)] cursor-pointer"
                        style={{
                          background:
                            'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
                        }}
                      >
                        <span>التفاصيل والطلب</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
