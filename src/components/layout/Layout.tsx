import React, { ReactNode } from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';
import AnimatedBackground from './AnimatedBackground';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = 'Daxon Rei | 火星科幻纪事' 
}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Daxon Rei的科幻创作博客 - 探索未来社会、仿生人伦理与虚拟意识" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&family=Rajdhani:wght@300;400;500;600;700&family=VT323&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css" />
      </Head>
      
      
      <div className="flex flex-col min-h-screen scrollbar-neon  bg-gradient-to-br from-dark-base via-dark-base to-neon-purple/20">
        <Header />
        <main className="flex-grow container mx-auto px-4 sm:px-8 relative z-10">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;