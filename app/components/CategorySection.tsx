'use client';

import React from 'react';
import SmallCategoryCard from './SmallCategoryCard';
import { usePageContext } from '@/app/context/PageContext';

export default function CategorySection() {
  const { navigateTo } = usePageContext();

  return (
    <section className="flex flex-col gap-4 bg-white/80 dark:bg-gray-800/80 rounded-lg p-2 shadow-lg">
      {/* Сітка карток в один ряд */}
      <div className="w-full grid grid-cols-6 gap-3">
        {/* 8 карток категорій */}
        {Array.from({ length: 8 }).map((_, i) => (
          <SmallCategoryCard 
            key={i} 
            title="КАРТИ" 
            imageSrc="/images/tf.png" 
            onClick={() => navigateTo('cards')}
          />
        ))}
      </div>
    </section>
  );
}
