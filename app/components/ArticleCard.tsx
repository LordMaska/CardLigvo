'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ArticleCardProps {
  title: string;
  description: string;
  imageSrc?: string;
  onClick?: () => void;
}

export default function ArticleCard({ title, description, imageSrc, onClick }: ArticleCardProps) {
  const handleClick = () => {
    // Добавляємо невелику затримку перед переходом для гладкої анімації
    if (onClick) {
      setTimeout(() => onClick(), 100);
    }
  };

  return (
    <motion.button 
      onClick={handleClick}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-yellow-500/30 flex flex-col hover:shadow-2xl hover:border-yellow-400 block cursor-pointer w-full text-left"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
    >
      {/* Місце для картинки */}
      {/* ВАЖЛИВО: Для Next Image з параметром fill, батьківський div МАЄ мати клас relative */}
      <motion.div 
        className="bg-gray-800 h-48 w-full relative overflow-hidden"
      >
        {imageSrc && (
          <Image 
            src={imageSrc} 
            alt={title} 
            fill 
            className="object-cover" 
          />
        )}
      </motion.div>

      {/* Текстова частина */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-2xl font-bold italic text-gray-900 dark:text-gray-100">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
      </div>
      
    </motion.button>
  );
}
