import React from 'react';
//import CategoryCard from './CategoryCard';
import SmallCategoryCard from './SmallCategoryCard';

export default function CategorySection() {
  return (
    <section className="flex flex-col gap-4 bg-white/80 rounded-lg p-2 shadow-lg">
      {/* Сітка карток в один ряд */}
      <div className="w-full grid grid-cols-6 gap-3">
        {/* 10 карток-заглушок */}
        {Array.from({ length: 8 }).map((_, i) => (
          <SmallCategoryCard key={i} title="КАРТИ" imageSrc="/images/tf.png" />
        ))}
      </div>
    </section>
  );
}
