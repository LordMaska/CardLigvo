'use client';

import React from 'react';
import Image from 'next/image';
import { usePageContext } from '@/app/context/PageContext';
import { useTheme } from '@/app/context/ThemeContext';

export default function Header() {
  const { currentPage, navigateTo } = usePageContext();
  const { theme, toggleTheme } = useTheme();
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
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="text-white hover:text-yellow-400 transition-colors p-2 rounded-lg hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
              </svg>
            )}
          </button>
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
      </div>
    </header>
  );
}
