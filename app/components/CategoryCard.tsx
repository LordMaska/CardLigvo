import React from 'react';

interface CategoryCardProps {
  title: string;
  description: string;
}

export default function CategoryCard({ title, description }: CategoryCardProps) {
  return (
    <div className="w-full md:w-1/3">
      <div className="h-full bg-purple-900 rounded-xl p-4 border-2 border-yellow-400 flex flex-col justify-end text-white shadow-lg">
        <h2 className="text-4xl font-bold italic">{title}</h2>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
}
