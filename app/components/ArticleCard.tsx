import React from 'react';
import Image from 'next/image';

interface ArticleCardProps {
  title: string;
  description: string;
  imageSrc?: string;
}

export default function ArticleCard({ title, description, imageSrc }: ArticleCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-yellow-500/30 flex flex-col">
      
      {/* Місце для картинки */}
      {/* ВАЖЛИВО: Для Next Image з параметром fill, батьківський div МАЄ мати клас relative */}
      <div className="bg-gray-800 h-48 w-full relative">
        {imageSrc && (
          <Image 
            src={imageSrc} 
            alt={title} 
            fill 
            className="object-cover" 
          />
        )}
      </div>

      {/* Текстова частина */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-2xl font-bold italic text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      
    </div>
  );
}
