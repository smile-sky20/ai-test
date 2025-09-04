import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header: React.FC = () => {
  const pathname = usePathname();

  // 定义导航项数组
  const navItems = [
    { name: '首页', path: '/' },
    { name: '创作日记', path: '#journal' },
    { name: '脑洞设定', path: '#concepts' },
    { name: 'AI共创', path: '#ai-collab' },
    { name: '读者留言', path: '#messages' },
    { name: '关于作者', path: '#about' },
  ];
  const [isAcitve, setIsActive] = React.useState(0)
  const handleSetActive = (index: number) => {
    setIsActive(index)
  }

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
            <ul className="flex flex-wrap justify-center text-white md:justify-end gap-4 md:gap-6 text-sm font-medium">
              {navItems.map((item, index) => (
                <li key={index} onClick={() => handleSetActive(index)}>
                  <Link
                    href={item.path} 
                    className={`hover:text-neon-blue transition-colors duration-300 ${isAcitve === index ? 'border-b-2 border-neon-blue pb-1' : ''
                      }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;