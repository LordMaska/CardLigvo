import React from 'react';
import ArticleCard from './ArticleCard';

export default function ArticlesSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-2">

      <ArticleCard 
        title="Оновлення карт" 
        description="Опис" 
        imageSrc="/images/article.png"
      />

      {/* Виводимо 4 картки статей */}
      {Array.from({ length: 5 }).map((_, i) => (
        <ArticleCard 
          key={i} 
          title="Назва статті" 
          description="Опис" 
        />
      ))}
    </section>
  );
}
