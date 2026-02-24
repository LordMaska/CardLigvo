import React, { createContext, useContext, useState } from 'react';

export type PageType = 'home' | 'cards' | 'article';

interface ArticleData {
  id: string;
  title: string;
  description: string;
  image?: string;
}

interface PageContextType {
  currentPage: PageType;
  articleId?: string;
  navigateTo: (page: PageType, articleId?: string) => void;
}

const PageContext = createContext<PageContextType | undefined>(undefined);

export function PageProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [articleId, setArticleId] = useState<string>();

  const navigateTo = (page: PageType, id?: string) => {
    setCurrentPage(page);
    setArticleId(id);
    window.scrollTo(0, 0);
  };

  return (
    <PageContext.Provider value={{ currentPage, articleId, navigateTo }}>
      {children}
    </PageContext.Provider>
  );
}

export function usePageContext() {
  const context = useContext(PageContext);
  if (!context) {
    throw new Error('usePageContext must be used within PageProvider');
  }
  return context;
}
