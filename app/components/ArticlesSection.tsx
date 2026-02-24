'use client';

import React from 'react';
import ArticleCard from './ArticleCard';
import { usePageContext } from '@/app/context/PageContext';

export default function ArticlesSection() {
  const { navigateTo } = usePageContext();

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-2">

      <ArticleCard 
        title="Оновлення карт" 
        description="Опис" 
        imageSrc="/images/article.png"
        onClick={() => navigateTo('article', '1')}
      />

      {/* Виводимо 5 картки статей */}
      {Array.from({ length: 5 }).map((_, i) => (
        <ArticleCard 
          key={i} 
          title="Назва статті" 
          description="Опис"
          onClick={() => navigateTo('article', `${i + 2}`)}
        />
      ))}
    </section>
  );
}
