'use client';

import { useState } from 'react';
import { ArrowLeftRight, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, PRODUCTS } from '@/lib/catalog-data';
import {
  buildMattressComparisonRows,
  buildWhatsAppOrderUrl,
} from '@/lib/catalog-logic';
import { StudioImage } from './StudioImage';

export function ComparisonView() {
  const mattresses = PRODUCTS.filter((p) => p.category === 'mattresses');
  const [leftId, setLeftId] = useState<string>(mattresses[2]?.id ?? mattresses[0].id);
  const [rightId, setRightId] = useState<string>(mattresses[1]?.id ?? mattresses[1].id);

  const leftModel =
    mattresses.find((m) => m.id === leftId) ?? mattresses[0];
  const rightModel =
    mattresses.find((m) => m.id === rightId) ?? mattresses[1];

  const rows = buildMattressComparisonRows(leftModel, rightModel);

  return (
    <div dir="rtl" className="flex flex-col gap-4">
      {/* Model Selectors */}
      <div className="rounded-[22px] bg-white p-3.5 ring-1 ring-[#EEF3FF] shadow-[0_12px_28px_-14px_rgba(11,34,101,0.12)]">
        <div className="flex items-center justify-center gap-2 text-[12px] font-bold text-[#0052FF] mb-3">
          <ArrowLeftRight className="w-4 h-4" />
          <span>اختر موديلين للمقارنة المباشرة</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="compare-left"
              className="block text-[11px] font-semibold text-[#0B2265]/60 mb-1"
            >
              الموديل الأول
            </label>
            <select
              id="compare-left"
              value={leftModel.id}
              onChange={(e) => setLeftId(e.target.value)}
              className="w-full min-h-[42px] px-2.5 rounded-xl bg-[#F4F7FF] border border-[#DCE6FF] text-[12.5px] font-bold text-[#0B2265] focus:outline-none focus:ring-2 focus:ring-[#0052FF]"
            >
              {mattresses.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nameAr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="compare-right"
              className="block text-[11px] font-semibold text-[#0B2265]/60 mb-1"
            >
              الموديل الثاني
            </label>
            <select
              id="compare-right"
              value={rightModel.id}
              onChange={(e) => setRightId(e.target.value)}
              className="w-full min-h-[42px] px-2.5 rounded-xl bg-[#F4F7FF] border border-[#DCE6FF] text-[12.5px] font-bold text-[#0B2265] focus:outline-none focus:ring-2 focus:ring-[#0052FF]"
            >
              {mattresses.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nameAr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-side Studio Thumbnails */}
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          {[leftModel, rightModel].map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="rounded-[16px] bg-[#F8FAFF] border border-[#EEF3FF] overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F6F8FC]">
                <StudioImage
                  src={item.explodedDiagramImage ?? item.image}
                  alt={`مخطط طبقات ${item.nameAr}`}
                  sizes="170px"
                  className="object-contain"
                />
              </div>
              <div className="p-2 text-center">
                <span className="block font-bold text-[12.5px] text-[#0B2265] truncate">
                  {item.nameAr}
                </span>
                <span className="font-brand-en text-[10px] text-[#0052FF]">
                  {item.englishCode}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="rounded-[22px] bg-white ring-1 ring-[#EEF3FF] shadow-[0_12px_28px_-14px_rgba(11,34,101,0.12)] overflow-hidden">
        {rows.map((row, idx) => (
          <div
            key={row.labelAr}
            className={`px-3.5 py-3 ${
              idx !== rows.length - 1 ? 'border-b border-[#F1F5FF]' : ''
            }`}
          >
            <span className="block text-[11px] font-bold text-[#0052FF] mb-1 text-center">
              {row.labelAr}
            </span>
            <div className="grid grid-cols-2 gap-3 text-center">
              <span className="text-[12px] font-semibold text-[#0B2265] leading-snug">
                {row.leftValue}
              </span>
              <span className="text-[12px] font-semibold text-[#0B2265] leading-snug border-r border-[#EEF3FF] pr-2">
                {row.rightValue}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* WhatsApp Order Buttons for Both Compared Models */}
      <div className="grid grid-cols-2 gap-2.5">
        {[leftModel, rightModel].map((item, idx) => (
          <a
            key={`${item.id}-cta-${idx}`}
            href={buildWhatsAppOrderUrl({
              whatsappNumber: BRAND_CONFIG.whatsappNumber,
              productNameAr: item.nameAr,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3 py-2 rounded-full text-white text-[11.5px] font-bold flex items-center justify-center gap-1.5 shadow-[0_8px_20px_-6px_rgba(0,82,255,0.4)]"
            style={{
              background: 'linear-gradient(135deg, #0052FF 0%, #0038CC 100%)',
            }}
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">طلب {item.nameAr}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
