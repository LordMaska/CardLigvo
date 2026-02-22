import React from 'react';

interface CategoryCardProps {
  title: string;
  description: string;
  imageSrc?: string;
}

import Image from 'next/image';

export default function CategoryCard({ title, description, imageSrc }: CategoryCardProps) {
  return (
    // 1. ГОЛОВНИЙ КОНТЕЙНЕР
    // relative - обов'язково, щоб утримувати картинку всередині
    // overflow-hidden - обрізає краї картинки по заокругленню (rounded-xl)
    <div className="relative w-full h-40 rounded-xl overflow-hidden border-2 border-yellow-400 shadow-lg flex flex-col justify-end p-6">
      
      {/* 2. ЗОБРАЖЕННЯ (Нижній шар: z-0) */}
      {imageSrc && (
        <Image 
          src={imageSrc} 
          alt={title} 
          fill 
          className="object-cover z-0" 
        />
      )}

      {/* 3. ГРАДІЄНТ (Середній шар: z-10) 
          Він необхідний, щоб білий текст було видно навіть на світлій картинці. 
          Він плавно переходить від чорного знизу до прозорого зверху. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

      {/* 4. ТЕКСТ (Верхній шар: z-20) 
          relative тут потрібен, щоб z-20 спрацював і витягнув текст поверх градієнта та картинки */}
      <div className="relative z-20 text-white">
        <h2 className="text-4xl font-bold italic drop-shadow-md">{title}</h2>
        <p className="text-sm mt-1 text-gray-200 drop-shadow-md">{description}</p>
      </div>

    </div>
  );
}
