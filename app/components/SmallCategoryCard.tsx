import React from 'react';

interface SmallCategoryCardProps {
  title: string;
}

export default function SmallCategoryCard({ title }: SmallCategoryCardProps) {
  return (
    <div className="bg-orange-800 rounded-lg border border-yellow-400 h-24 flex items-end p-2 text-white shadow-md">
      <span className="font-bold italic">{title}</span>
    </div>
  );
}
