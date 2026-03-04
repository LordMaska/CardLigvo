'use client';

import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CategorySection from './components/CategorySection';
import ArticlesSection from './components/ArticlesSection';
import ArticleDetail from './components/ArticleDetail';
import CardsPage from './components/CardsPage';
import { PageProvider, usePageContext } from './context/PageContext';
import { ThemeProvider } from './context/ThemeContext';

function HomeContent() {
  const { currentPage } = usePageContext();
  
  return (
    <>
      {/* Затемнення картинок при переході до статті */}
      {currentPage !== 'home' && (
        <div className="fixed inset-0 bg-black/50 z-30 pointer-events-none top-16" />
      )}
      <CategorySection />
      <ArticlesSection />
    </>
  );
}

function PageContent() {
  const { currentPage, articleId } = usePageContext();

  switch (currentPage) {
    case 'home':
      return <HomeContent />;
    case 'cards':
      return <CardsPage />;
    case 'article':
      return <ArticleDetail articleId={articleId} />;
    default:
      return <HomeContent />;
  }
}

function HomeInner() {
  return (
    <div className="min-h-screen flex flex-col bg-[#e5e5e5] dark:bg-[#0a0a0a]">
      <Header />

      {/* ОСНОВНИЙ КОНТЕНТ */}
      <main className="flex-grow max-w-7xl mx-auto w-full p-2 flex flex-col gap-8 relative">
        <PageContent />
      </main>

      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <PageProvider>
        <HomeInner />
      </PageProvider>
    </ThemeProvider>
  );
}