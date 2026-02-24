'use client';

import React from 'react';
import Image from 'next/image';
import { usePageContext } from '@/app/context/PageContext';

export default function Header() {
  const { currentPage, navigateTo } = usePageContext();
  const showBackButton = currentPage !== 'home';

  return (
    <header className="h-16 bg-[#1a1a1a] shadow-lg">
      <div className="max-w-7xl mx-auto w-full h-full flex justify-between items-center px-2">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <button 
              onClick={() => navigateTo('home')}
              className="text-white hover:text-yellow-400 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span className="text-xl">←</span>
              <span>Назад</span>
            </button>
          )}
          {!showBackButton && (
            <button 
              onClick={() => navigateTo('home')}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/Ligvo-logo.png"
                alt="Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </button>
          )}
        </div>
        <button 
          onClick={() => navigateTo('home')}
          className="cursor-pointer hover:opacity-80 transition-opacity"
        >
          <Image
            src="/images/CO-logo.png"
            alt="CO Logo"
            width={120}
            height={40}
            className="h-11 w-auto"
          />
        </button>
      </div>
    </header>
  );
}
