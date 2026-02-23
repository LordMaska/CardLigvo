import React from 'react';
import Image from 'next/image';
import { a } from 'framer-motion/client';

export default function Header() {
  return (
    <header className="h-16 bg-[#1a1a1a] shadow-lg">
      <div className="max-w-7xl mx-auto w-full h-full flex justify-between items-center px-2">
      {/*<div className="text-white font-bold">Логотипи (Ліворуч)</div> */}
      <Image
        src="/images/Ligvo-logo.png"
        alt="Logo"
        width={120}
        height={40}
        className="h-10 w-auto"
      />
      {/*<div className="text-white font-bold">CO CAT AND OWL</div>*/}
      <Image
        src="/images/CO-logo.png"
        alt="CO Logo"
        width={120}
        height={40}
        className="h-11 w-auto"
      />
      </div>
    </header>
  );
}
