import React from 'react';

interface ArticleCardProps {
  title: string;
  description: string;
  imageSrc?: string;
}

export default function ArticleCard({ title, description, imageSrc }: ArticleCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md border border-yellow-500/30 flex flex-col">
      {/* Місце для картинки */}
      <div className="bg-gray-800 h-48 w-full">
        {imageSrc && <img src={imageSrc} alt={title} className="w-full h-full object-cover" />}
      </div>
      {/* Текстова частина */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-2xl font-bold italic text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}
