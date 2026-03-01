'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BANNERS } from './utils/mockData';

export const HeroSection: React.FC = () => {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentBannerIndex(prev => (prev + 1) % BANNERS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrevious = () => {
    setCurrentBannerIndex(prev => (prev - 1 + BANNERS.length) % BANNERS.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentBannerIndex(prev => (prev + 1) % BANNERS.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentBannerIndex(index);
    setIsAutoPlay(false);
  };

  const currentBanner = BANNERS[currentBannerIndex];

  return (
    <section className="w-full overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 py-8">
        {/* Carousel Container */}
        <div className="relative h-64 md:h-96 overflow-hidden rounded-2xl">
          {/* Banners */}
          {BANNERS.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentBannerIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="h-full w-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center px-6 md:px-12">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 animate-fade-in">
                  {banner.title}
                </h2>
                <p className="text-lg md:text-xl text-white/90 mb-4 animate-fade-in">
                  {banner.subtitle}
                </p>
                <button className="w-fit px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth">
                  {banner.cta}
                </button>
              </div>
            </div>
          ))}

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm transition-smooth"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>

          <button
            onClick={goToNext}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm transition-smooth"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5 text-white" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            {BANNERS.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentBannerIndex
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
