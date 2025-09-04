import React from 'react';
import Link from 'next/link';
// import { useRouter } from 'next/router';

const Header: React.FC = () => {
  // const router = useRouter();
  
  // 检查当前路径是否匹配链接
  // const isActive = (path: string) => router.pathname === path;
  
  return (
    <header className="relative z-10 py-6 px-4 sm:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link href="/">
              <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-orbitron font-bold text-white cursor-pointer">
                <span className="text-neon-blue animate-glow">DAXON</span> 
                <span className="text-neon-purple animate-pulse-slow">REI</span>
              </h1>
            </Link>
            <p className="ml-1 text-neon-blue/80 font-pixel text-lg tracking-wider">MARS-BASED SF WRITER</p>
          </div>
          
          {/* 导航 */}
          <nav className="w-full md:w-auto">
            <ul className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6 text-sm font-medium">
              <li>
                {/* <Link href="/" className={`hover:text-neon-blue transition-colors duration-300 ${isActive('/') ? 'border-b-2 border-neon-blue pb-1' : ''}`}>
                  首页
                </Link> */}
              </li>
              <li>
                <Link href="#journal" className="hover:text-neon-blue transition-colors duration-300">
                  创作日记
                </Link>
              </li>
              <li>
                <Link href="#concepts" className="hover:text-neon-blue transition-colors duration-300">
                  脑洞设定
                </Link>
              </li>
              <li>
                <Link href="#ai-collab" className="hover:text-neon-blue transition-colors duration-300">
                  AI共创
                </Link>
              </li>
              <li>
                <Link href="#messages" className="hover:text-neon-blue transition-colors duration-300">
                  读者留言
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-neon-blue transition-colors duration-300">
                  关于作者
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
    