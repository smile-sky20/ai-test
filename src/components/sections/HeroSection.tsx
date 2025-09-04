import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection: React.FC = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="w-full md:w-1/2">
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-orbitron font-bold mb-6">
            <span className="text-white">未来社会的虚构观察者</span>
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            定居火星的科幻小说家，探索仿生人伦理、虚拟意识与赛博朋克未来。
            在这里，我分享未完成的写作片段、世界观设定和AI辅助创作实验。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="#journal" className="px-6 py-2 bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue border border-neon-blue rounded transition-all duration-300 transform hover:-translate-y-1">
              最新日记
            </Link>
            <Link href="#concepts" className="px-6 py-2 bg-neon-purple/20 hover:bg-neon-purple/30 text-neon-purple border border-neon-purple rounded transition-all duration-300 transform hover:-translate-y-1">
              设定集
            </Link>
            <Link href="#subscribe" className="px-6 py-2 bg-transparent hover:bg-white/10 text-white border border-white rounded transition-all duration-300 transform hover:-translate-y-1">
              订阅更新
            </Link>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative">
          <div className="relative h-[300px] sm:h-[400px] overflow-hidden rounded-lg border border-neon-blue/50 border-glow animate-float">
            <Image 
              src="/img/mars.png" 
              alt="Daxon Rei在火星殖民地的工作室" 
              fill
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-dark-base/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="text-white text-xl font-orbitron mb-2">2089年火星殖民地日志</h3>
              <p className="text-neon-blue font-pixel">第42次太阳风暴观测记录</p>
            </div>
          </div>
          {/* 浮动数据元素 */}
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-neon-purple/20 rounded-full border border-neon-purple/50 animate-pulse-slow"></div>
          <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-neon-blue/20 rounded-full border border-neon-blue/50 animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;