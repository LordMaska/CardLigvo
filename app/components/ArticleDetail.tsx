'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// Тимчасові дані (потім можна замінити на API запити)
const articles: Record<string, any> = {
  '1': {
    title: 'Оновлення карт',
    description: 'Опис',
    image: '/images/article.png',
    content: 'Тут буде основний контент статті про оновлення карт...'
  },
  '2': {
    title: 'Назва статті',
    description: 'Опис',
    image: '/images/article.png',
    content: 'Контент другої статті...'
  },
  '3': {
    title: 'Третя стаття',
    description: 'Опис про третю статтю',
    image: '/images/article.png',
    content: 'Контент третьої статті...'
  }
};

interface ArticleDetailProps {
  articleId?: string;
}

export default function ArticleDetail({ articleId = '1' }: ArticleDetailProps) {
  const article = articles[articleId] || articles['1'];

  return (
    <motion.div
      className="relative z-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Велике зображення на всю ширину з анімацією розширення */}
      <motion.div 
        layoutId={`article-image-${articleId}`}
        className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-96 -mt-2"
        initial={{ 
          opacity: 0,
          scale: 0.8,
          borderRadius: '16px'
        }}
        animate={{ 
          opacity: 1,
          scale: 1,
          borderRadius: '0px'
        }}
        transition={{ 
          duration: 0.6,
          ease: 'easeInOut'
        }}
      >
        {article.image && (
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        )}
      </motion.div>

      {/* Заголовок та опис з анімацією появлення */}
      <motion.div 
        className="flex flex-col gap-4 mt-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
      >
        <h1 className="text-4xl font-bold italic text-gray-900 dark:text-gray-100">{article.title}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">{article.description}</p>
      </motion.div>

      {/* Контент статті з анімацією */}
      <motion.div 
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-yellow-500/30"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' }}
      >
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {article.content}
        </p>
      </motion.div>
    </motion.div>
  );
}
