'use client';

import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';

export default function CardsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#e5e5e5]">
      <Header showBackButton={true} backHref="/" />

      <main className="flex-grow max-w-7xl mx-auto w-full p-6 flex flex-col gap-8">
        <h1 className="text-4xl font-bold italic text-gray-900">КАРТИ</h1>
        
        <div className="bg-white rounded-xl p-6 shadow-lg border border-yellow-500/30">
          <p className="text-gray-700 leading-relaxed">
            Тут розташується вміст сторінки категорії КАРТИ
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
