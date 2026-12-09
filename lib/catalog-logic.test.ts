import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMattressComparisonRows,
  buildWhatsAppOrderUrl,
  countMattressesByBrand,
  filterMattressesByBrandAndSpec,
  filterProducts,
  formatPriceEGP,
  getDefaultSize,
  resolveSelectedPrice,
} from './catalog-logic';
import type { ProductItem } from './catalog-types';

const mockImg = { src: '/mock.jpg', width: 800, height: 600 };

const sampleProducts: ProductItem[] = [
  {
    id: 'm1',
    category: 'mattresses',
    nameAr: 'مرتبة موكا 27',
    englishCode: 'Mocha 27',
    taglineAr: 'وصف تجريبي',
    filterTags: ['bonnell'],
    image: mockImg,
    officialUrl: 'https://americanhouse.life',
    heightCm: 27,
    coreTypeAr: 'سوست متصلة كربونية',
    firmnessAr: 'متوسطة الصلابة',
    summerFaceAr: 'قطن 100%',
    winterFaceAr: 'فايبر 200 غ',
    bestForAr: 'الاستخدام اليومي',
    warrantyYears: 10,
    layersCount: 8,
    sizes: [
      { label: '120', dimensions: '120 × 200 سم' },
      { label: '160', dimensions: '160 × 200 سم' },
    ],
    specsAr: ['ضمان 10 سنوات'],
  },
  {
    id: 'm2',
    category: 'mattresses',
    nameAr: 'مرتبة بوكيت 30',
    englishCode: 'Pocket 30',
    taglineAr: 'وصف تجريبي',
    filterTags: ['pocket'],
    image: mockImg,
    officialUrl: 'https://americanhouse.life',
    heightCm: 30,
    coreTypeAr: 'سوست منفصلة مغلفة',
    firmnessAr: 'متوسطة مرنة',
    summerFaceAr: 'دبل نت شانيه',
    winterFaceAr: 'جاكار 72% قطن',
    bestForAr: 'الأزواج',
    warrantyYears: 10,
    layersCount: 7,
    sizes: [{ label: '180', dimensions: '180 × 200 سم' }],
    specsAr: ['سوست منفصلة'],
  },
  {
    id: 'm3-wb',
    category: 'mattresses',
    brandLine: 'white-bear',
    brandLabelAr: 'وايت بير',
    nameAr: 'مرتبة وايت بير لوكا 25',
    englishCode: 'WHITE BEAR · LUKA (25)',
    taglineAr: 'وصف تجريبي',
    filterTags: ['white-bear', 'bonnell'],
    image: '/assets/americanhouse/wb-luka-25.jpg',
    explodedDiagramImage: '/assets/diagrams/wb-luka-25.jpg',
    officialUrl: 'https://americanhouse.life/product/9/view',
    heightCm: 25,
    coreTypeAr: 'نوابض بونيل متصلة',
    firmnessAr: 'متوسطة عملية',
    summerFaceAr: 'قطن طبيعي 100%',
    winterFaceAr: 'ألياف شتوية',
    bestForAr: 'الاستخدام اليومي',
    warrantyYears: 10,
    layersCount: 8,
    sizes: [{ label: '160', dimensions: '160 × 200 سم' }],
    specsAr: ['ضمان 10 سنوات'],
  },
  {
    id: 'b1',
    category: 'beddings',
    beddingSubType: 'pillows',
    nameAr: 'مخدة طبية',
    englishCode: 'Ortho',
    taglineAr: 'وصف',
    filterTags: ['pillows'],
    image: mockImg,
    officialUrl: 'https://americanhouse.life',
    sizes: [{ label: '50×70', dimensions: '50 × 70 سم', price: 1450 }],
    specsAr: ['ميموري فوم'],
  },
];

test('filterProducts returns all products in category when filterKey is all', () => {
  const result = filterProducts(sampleProducts, 'mattresses', 'all');
  assert.equal(result.length, 3);
});

test('filterProducts narrows down mattresses by spec or brand tag and unified beddings by tag', () => {
  const pocketOnly = filterProducts(sampleProducts, 'mattresses', 'pocket');
  assert.equal(pocketOnly.length, 1);
  assert.equal(pocketOnly[0].id, 'm2');

  const whiteBearOnly = filterProducts(sampleProducts, 'mattresses', 'white-bear');
  assert.equal(whiteBearOnly.length, 1);
  assert.equal(whiteBearOnly[0].id, 'm3-wb');

  const pillows = filterProducts(sampleProducts, 'beddings', 'pillows');
  assert.equal(pillows.length, 1);
  assert.equal(pillows[0].id, 'b1');
});

test('countMattressesByBrand and filterMattressesByBrandAndSpec group mattresses by brand and spec', () => {
  const counts = countMattressesByBrand(sampleProducts);
  assert.equal(counts['american-house'], 2);
  assert.equal(counts['white-bear'], 1);

  const ahAll = filterMattressesByBrandAndSpec(sampleProducts, 'american-house', 'all');
  assert.equal(ahAll.length, 2);

  const ahPocket = filterMattressesByBrandAndSpec(sampleProducts, 'american-house', 'pocket');
  assert.equal(ahPocket.length, 1);
  assert.equal(ahPocket[0].id, 'm2');

  const wbAll = filterMattressesByBrandAndSpec(sampleProducts, 'white-bear', 'all');
  assert.equal(wbAll.length, 1);
  assert.equal(wbAll[0].id, 'm3-wb');
});

test('getDefaultSize prefers 160 or 180 when present', () => {
  const size = getDefaultSize(sampleProducts[0]);
  assert.equal(size.label, '160');
});

test('resolveSelectedPrice returns undefined for showcase-only items and price for beddings', () => {
  assert.equal(resolveSelectedPrice(sampleProducts[0], '120'), undefined);
  assert.equal(resolveSelectedPrice(sampleProducts[3], '50×70'), 1450);
});

test('formatPriceEGP formats tabular numbers with currency suffix', () => {
  assert.equal(formatPriceEGP(14500), '14,500 ج.م');
});

test('buildWhatsAppOrderUrl handles showcase mattresses without price and beddings with price', () => {
  const showcaseUrl = buildWhatsAppOrderUrl({
    whatsappNumber: '201202877047',
    productNameAr: 'مرتبة أمريكان هاوس موكا 27',
  });
  assert.match(showcaseUrl, /^https:\/\/wa\.me\/201202877047\?text=/);
  const decodedShowcase = decodeURIComponent(showcaseUrl.split('text=')[1]);
  assert.match(decodedShowcase, /مرتبة أمريكان هاوس موكا 27/);
  assert.doesNotMatch(decodedShowcase, /السعر الموضح/);

  const beddingUrl = buildWhatsAppOrderUrl({
    whatsappNumber: '+20 12 02877047',
    productNameAr: 'لحاف فندقي',
    sizeDimensions: '240 × 260 سم',
    colorNameAr: 'أبيض فندقي',
    price: 3250,
  });
  assert.match(beddingUrl, /^https:\/\/wa\.me\/201202877047\?text=/);
  const decodedBedding = decodeURIComponent(beddingUrl.split('text=')[1]);
  assert.match(decodedBedding, /3,250 ج\.م/);
});

test('buildMattressComparisonRows builds aligned specification rows', () => {
  const rows = buildMattressComparisonRows(sampleProducts[0], sampleProducts[1]);
  assert.equal(rows.length, 8);
  assert.equal(rows[0].leftValue, '27 سم');
  assert.equal(rows[0].rightValue, '30 سم');
  assert.equal(rows[1].rightValue, 'سوست منفصلة مغلفة');
});
