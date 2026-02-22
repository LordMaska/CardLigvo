import React from 'react';
import CategoryCard from './CategoryCard';
import SmallCategoryCard from './SmallCategoryCard';

export default function CategorySection() {
  return (
    <section className="flex flex-col md:flex-row gap-4 items-stretch">
      {/* Велика картка ліворуч */}
      <CategoryCard title="КАРТИ" description="Опис" />

      {/* Сітка дрібних карток праворуч (2 ряди по 5) */}
      <div className="w-full md:w-2/3 grid grid-cols-5 gap-3">
        {/* 10 карток-заглушок */}
        {Array.from({ length: 7 }).map((_, i) => (
          <SmallCategoryCard key={i} title="КАРТИ" />
        ))}
      </div>
    </section>
  );
}
