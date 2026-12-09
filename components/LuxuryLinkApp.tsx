'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, useScroll } from 'motion/react';
import type { CategoryId, ProductItem } from '@/lib/catalog-types';
import { CategoryView } from './CategoryView';
import { HeroSection } from './HeroSection';
import { HubSection } from './HubSection';
import { MattressMediaModal } from './MattressGalleryModal';
import { ProductDrawer } from './ProductDrawer';

interface DrawerState {
  product: ProductItem;
  sizeLabel?: string;
  colorId?: string;
}

interface MediaModalState {
  product: ProductItem;
  mode: 'gallery' | 'video';
}

export function LuxuryLinkApp() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [drawerState, setDrawerState] = useState<DrawerState | null>(null);
  const [mediaModal, setMediaModal] = useState<MediaModalState | null>(null);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
  });

  const handleExploreClick = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const hubEl = container.querySelector('#hub-section');
    if (hubEl) {
      hubEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (categoryId: CategoryId) => {
    setActiveCategory(categoryId);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleBackToHub = () => {
    setActiveCategory(null);
    requestAnimationFrame(() => {
      const container = scrollContainerRef.current;
      const hubEl = container?.querySelector('#hub-section');
      hubEl?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center md:py-5 md:px-4 overflow-hidden bg-[#EEF3FF]">
      {/* Subtle Desktop Ambient Royal-Blue & Snow-White Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-36 -right-32 w-[540px] h-[540px] rounded-full blur-[110px] opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(0,82,255,0.45) 0%, rgba(238,243,255,0) 70%)',
          }}
        />
        <div
          className="absolute -bottom-40 -left-32 w-[580px] h-[580px] rounded-full blur-[120px] opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(11,34,101,0.28) 0%, rgba(255,255,255,0) 72%)',
          }}
        />
      </div>

      {/* Sleek Mobile Viewport Frame */}
      <main
        ref={scrollContainerRef}
        className="relative z-10 w-full h-[100dvh] md:max-w-[430px] md:h-[min(860px,92dvh)] bg-white md:rounded-[36px] md:ring-1 md:ring-[#0B2265]/8 md:shadow-[0_28px_80px_-20px_rgba(11,34,101,0.22)] overflow-y-auto overflow-x-hidden no-scrollbar"
      >
        <AnimatePresence mode="wait">
          {activeCategory ? (
            <CategoryView
              key={activeCategory}
              categoryId={activeCategory}
              onBack={handleBackToHub}
              onOpenProduct={(product, sizeLabel, colorId) =>
                setDrawerState({ product, sizeLabel, colorId })
              }
              onOpenMattressMedia={(product, mode) =>
                setMediaModal({ product, mode })
              }
            />
          ) : (
            <div key="home-flow" className="flex flex-col w-full">
              <HeroSection
                scrollProgress={scrollYProgress}
                onExploreClick={handleExploreClick}
              />
              <HubSection onSelectCategory={handleSelectCategory} />
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Product Quick-View Bottom Sheet */}
      <ProductDrawer
        product={drawerState?.product ?? null}
        initialSizeLabel={drawerState?.sizeLabel}
        initialColorId={drawerState?.colorId}
        onClose={() => setDrawerState(null)}
      />

      {/* Mattress Gallery / Exploded Video Modal */}
      <MattressMediaModal
        product={mediaModal?.product ?? null}
        mode={mediaModal?.mode ?? null}
        onClose={() => setMediaModal(null)}
      />
    </div>
  );
}
