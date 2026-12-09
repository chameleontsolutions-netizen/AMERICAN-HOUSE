import type {
  ProductColorOption,
  ProductItem,
  ProductSizeOption,
} from './catalog-types';

/**
 * Filter products by category ('mattresses' or 'beddings') and active filter chip key.
 */
export function filterProducts(
  products: readonly ProductItem[],
  categoryId: 'mattresses' | 'beddings',
  filterKey: string
): ProductItem[] {
  const byCategory = products.filter((item) => item.category === categoryId);
  if (!filterKey || filterKey === 'all') {
    return byCategory;
  }
  return byCategory.filter((item) => item.filterTags.includes(filterKey));
}

export type MattressBrandLine = 'american-house' | 'white-bear';

/**
 * Count mattresses belonging to each main brand category.
 */
export function countMattressesByBrand(
  products: readonly ProductItem[]
): Record<MattressBrandLine, number> {
  let americanHouse = 0;
  let whiteBear = 0;
  for (const item of products) {
    if (item.category !== 'mattresses') continue;
    if (item.brandLine === 'white-bear') {
      whiteBear += 1;
    } else {
      americanHouse += 1;
    }
  }
  return {
    'american-house': americanHouse,
    'white-bear': whiteBear,
  };
}

/**
 * Filter mattresses by main brand category ('american-house' | 'white-bear') and optional construction spec tag.
 */
export function filterMattressesByBrandAndSpec(
  products: readonly ProductItem[],
  brandLine: MattressBrandLine,
  specKey: string
): ProductItem[] {
  const byBrand = products.filter(
    (item) =>
      item.category === 'mattresses' &&
      (item.brandLine ?? 'american-house') === brandLine
  );
  if (!specKey || specKey === 'all') {
    return byBrand;
  }
  return byBrand.filter((item) => item.filterTags.includes(specKey));
}

/**
 * Get the default size option for a product (prefers 160 or 180 cm when available, else first).
 */
export function getDefaultSize(product: ProductItem): ProductSizeOption {
  const preferred = product.sizes.find(
    (s) => s.label === '160' || s.label === '180'
  );
  return preferred ?? product.sizes[0];
}

/**
 * Get the default color option if the product supports color variants.
 */
export function getDefaultColor(
  product: ProductItem
): ProductColorOption | undefined {
  return product.colors?.[0];
}

/**
 * Resolve optional price for a selected size label (beddings may have prices; mattresses are showcase).
 */
export function resolveSelectedPrice(
  product: ProductItem,
  sizeLabel?: string
): number | undefined {
  if (!sizeLabel) {
    return getDefaultSize(product).price;
  }
  const match = product.sizes.find((s) => s.label === sizeLabel);
  return match ? match.price : getDefaultSize(product).price;
}

/**
 * Format numeric price with clean grouping for tabular Arabic display.
 */
export function formatPriceEGP(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
  return `${formatted} ج.م`;
}

/**
 * Build an encoded WhatsApp order/inquiry URL pre-filled with product, optional size, optional color, and optional price.
 */
export function buildWhatsAppOrderUrl(params: {
  whatsappNumber: string;
  productNameAr: string;
  sizeDimensions?: string;
  colorNameAr?: string;
  price?: number;
}): string {
  const cleanPhone = params.whatsappNumber.replace(/[^\d]/g, '');
  const lines = [
    'مرحباً AMERICAN HOUSE، أرغب في طلب المنتج التالي:',
    `• المنتج: ${params.productNameAr}`,
  ];
  if (params.sizeDimensions) {
    lines.push(`• المقاس: ${params.sizeDimensions}`);
  }
  if (params.colorNameAr) {
    lines.push(`• اللون: ${params.colorNameAr}`);
  }
  if (typeof params.price === 'number') {
    lines.push(`• السعر الموضح: ${formatPriceEGP(params.price)}`);
  }
  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export interface ComparisonRow {
  labelAr: string;
  leftValue: string;
  rightValue: string;
}

/**
 * Build structured comparison rows between two mattress models.
 */
export function buildMattressComparisonRows(
  left: ProductItem,
  right: ProductItem
): ComparisonRow[] {
  return [
    {
      labelAr: 'الارتفاع الكلي',
      leftValue: left.heightCm ? `${left.heightCm} سم` : '—',
      rightValue: right.heightCm ? `${right.heightCm} سم` : '—',
    },
    {
      labelAr: 'نظام الدعم',
      leftValue: left.coreTypeAr ?? '—',
      rightValue: right.coreTypeAr ?? '—',
    },
    {
      labelAr: 'درجة الصلابة',
      leftValue: left.firmnessAr ?? '—',
      rightValue: right.firmnessAr ?? '—',
    },
    {
      labelAr: 'الوجه الصيفي',
      leftValue: left.summerFaceAr ?? '—',
      rightValue: right.summerFaceAr ?? '—',
    },
    {
      labelAr: 'الوجه الشتوي',
      leftValue: left.winterFaceAr ?? '—',
      rightValue: right.winterFaceAr ?? '—',
    },
    {
      labelAr: 'عدد الطبقات',
      leftValue: left.layersCount ? `${left.layersCount} طبقات` : '—',
      rightValue: right.layersCount ? `${right.layersCount} طبقات` : '—',
    },
    {
      labelAr: 'الأنسب لـ',
      leftValue: left.bestForAr ?? '—',
      rightValue: right.bestForAr ?? '—',
    },
    {
      labelAr: 'فترة الضمان',
      leftValue: left.warrantyYears ? `${left.warrantyYears} سنوات` : '—',
      rightValue: right.warrantyYears ? `${right.warrantyYears} سنوات` : '—',
    },
  ];
}
