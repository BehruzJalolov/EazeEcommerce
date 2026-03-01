'use client';

import React, { useRef } from 'react';
import * as LucideIcons from 'lucide-react';
import { CATEGORIES } from './utils/mockData';

interface CategoriesSectionProps {
  onCategorySelect: (categoryId: string) => void;
  selectedCategory?: string;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onCategorySelect,
  selectedCategory,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const getIcon = (iconName: string) => {
    const Icons = LucideIcons as Record<string, React.ComponentType<any>>;
    const Icon = Icons[iconName];
    return Icon ? <Icon className="h-6 w-6" /> : null;
  };

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Shop by Category</h2>

        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex gap-4 overflow-x-auto pb-4"
        >
          {CATEGORIES.map(category => (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-3 rounded-xl p-4 transition-smooth ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:border-primary'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center">
                {getIcon(category.icon)}
              </div>
              <span className="whitespace-nowrap text-sm font-medium">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
