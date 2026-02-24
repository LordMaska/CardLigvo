'use client';

import React from 'react';
import Image from 'next/image';

interface SmallCategoryCardProps {
  title: string;
  imageSrc?: string;
  onClick?: () => void;
}

export default function SmallCategoryCard({ title, imageSrc, onClick }: SmallCategoryCardProps) {
  return (
    <button 
      onClick={onClick}
      className="relative w-full h-20 rounded-lg border-2 border-yellow-400 overflow-hidden shadow-md block hover:shadow-lg hover:scale-105 hover:border-yellow-300 transition-all cursor-pointer"
    >
      {imageSrc && (
        <Image 
          src={imageSrc} 
          alt={title} 
          fill 
          className="object-cover z-0" 
        />
      )}

      {/* Градієнт для видимості тексту */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />

      {/* Текст поверх зображення */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-2 text-white">
        <span className="font-bold italic text-sm">{title}</span>
      </div>
    </button>
  );
}
