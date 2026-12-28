'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Icon } from './ui/Icon';
import { cn } from '@/app/lib/cn';

interface SlideImage {
  caption?: {
    es?: string;
    en?: string;
    ca?: string;
    nl?: string;
    de?: string;
  };
  alt: string;
  image: {
    asset: {
      _id: string;
      url: string;
    };
  };
}

interface CelebrationsSliderProps {
  images: SlideImage[];
  showOnMobile?: boolean;
  autoplaySpeed?: number;
  labels?: {
    prev: string;
    next: string;
    goTo: string;
  };
  ariaLabel?: string;
}

const DEFAULT_LABELS = {
  prev: 'Imagen anterior',
  next: 'Imagen siguiente',
  goTo: 'Ir a imagen',
};

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function CelebrationsSlider({
  images,
  showOnMobile = true,
  autoplaySpeed,
  labels = DEFAULT_LABELS,
  ariaLabel = 'Celebraciones',
}: CelebrationsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (images.length <= 1 || isPaused || prefersReducedMotion) return;

    // En Sanity `autoplaySpeed` se guarda en segundos (2–15); aceptamos también ms por si llega un valor antiguo.
    const rawDelay = autoplaySpeed ?? 5.5;
    const delayMs = Math.min(60000, Math.max(2000, rawDelay > 100 ? rawDelay : rawDelay * 1000));

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, delayMs);

    return () => clearInterval(interval);
  }, [images.length, isPaused, prefersReducedMotion, autoplaySpeed]);

  if (!images || images.length === 0) return null;

  const goToSlide = (index: number) => setCurrentIndex(index);
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) nextSlide();
    else prevSlide();
  };

  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden',
        !showOnMobile && 'hidden md:block'
      )}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {images.map((slide, index) => (
        <div
          key={slide.image?.asset?._id || index}
          className={cn(
            'absolute inset-0 transition-opacity duration-700 ease-out',
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          )}
          aria-hidden={index !== currentIndex}
        >
          <Image
            src={slide.image?.asset?.url || ''}
            alt={slide.alt || 'Celebraciones'}
            fill
            className="object-cover"
            priority={index === 0}
            fetchPriority={index === 0 ? 'high' : undefined}
            sizes="100vw"
            quality={82}
          />
        </div>
      ))}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream-50/30 bg-sea-950/40 text-cream-50 backdrop-blur-sm transition-colors hover:bg-cream-50 hover:text-sea-900 sm:flex"
            aria-label={labels.prev}
          >
            <Icon name="chevron_left" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream-50/30 bg-sea-950/40 text-cream-50 backdrop-blur-sm transition-colors hover:bg-cream-50 hover:text-sea-900 sm:flex"
            aria-label={labels.next}
          >
            <Icon name="chevron_right" className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 sm:bottom-6">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                className="group inline-flex h-11 w-8 items-center justify-center"
                aria-label={`${labels.goTo} ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : undefined}
              >
                <span
                  className={cn(
                    'block h-0.5 rounded-full transition-all duration-300',
                    index === currentIndex
                      ? 'w-7 bg-cream-50'
                      : 'w-4 bg-cream-50/50 group-hover:bg-cream-50/80'
                  )}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
