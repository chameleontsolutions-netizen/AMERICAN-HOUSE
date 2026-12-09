'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function StudioImage({
  src,
  alt,
  className = 'object-cover',
  priority = false,
  sizes = '(max-width: 430px) 100vw, 430px',
}: StudioImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FF] to-[#E5EEFF] text-[#0B2265]/60 p-4 text-center">
        <Sparkles className="w-6 h-6 mb-1.5 text-[#0052FF]/60" />
        <span className="text-xs font-medium leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#EEF3FF]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer" />
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
