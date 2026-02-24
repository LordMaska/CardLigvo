'use client';

import React from 'react';
import Image from 'next/image';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { useParams } from 'next/navigation';

// Тимчасові дані (потім можна замінити на API запити)
const articles = {
  1: {
    title: 'Назва статті',
    description: 'Опис',
    image: '/images/article.png',
    content: 'Тут буде основний контент статті...'
  },
  2: {
    title: 'Друга статья',
    description: 'Опис другої статті',
    image: '/images/article.png',
    content: 'Контент другої статті...'
  }
};

export default function ArticlePage() {
  const params = useParams();
  const id = params.id as string;
  const article = articles[id as keyof typeof articles] || articles[1];

  return (
    <div className="min-h-screen flex flex-col bg-[#e5e5e5]">
      <Header showBackButton={true} backHref="/" />

      <main className="flex-grow w-full  flex flex-col ">
        {/* Велике зображення */}
        <div className="relative w-full h-96 rounded-xl overflow-hidden shadow-lg border-2 border-yellow-400">
          {article.image && (
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
            />
          )}
        </div>

        {/* Заголовок та опис */}
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold italic text-gray-900">{article.title}</h1>
          <p className="text-lg text-gray-600">{article.description}</p>
        </div>

        {/* Контент статті */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-yellow-500/30">
          <p className="text-gray-700 leading-relaxed">
            {article.content}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
