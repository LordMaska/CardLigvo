import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CategorySection from './components/CategorySection';
import ArticlesSection from './components/ArticlesSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#e5e5e5]">
      <Header />

      {/* ОСНОВНИЙ КОНТЕНТ */}
      <main className="flex-grow max-w-7xl mx-auto w-full p-2 flex flex-col gap-8">
        <CategorySection />
        <ArticlesSection />
      </main>

      <Footer />
    </div>
  );
}