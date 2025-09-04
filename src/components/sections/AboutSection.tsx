import React from 'react';
import Image from 'next/image';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <div className="relative">
            <div className="rounded-lg overflow-hidden border-4 border-dark-elevated">
              <Image 
                src="/img/person.png" 
                alt="Daxon Rei在火星的照片" 
                width={600}
                height={800}
                className="w-full h-auto"
              />
            </div>
            
            {/* 装饰元素 */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-neon-blue/20 rounded-full border border-neon-blue/50 animate-pulse-slow"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-neon-purple/20 rounded-full border border-neon-purple/50 animate-pulse-slow" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
        
        <div className="lg:col-span-3">
          <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-orbitron font-bold mb-6 text-white">
            关于 <span className="text-neon-blue">Daxon Rei</span>
          </h2>
          
          <div className="space-y-6 text-gray-300">
            <p>Daxon Rei是一位定居在火星奥林匹斯城的科幻小说家，专门探索未来社会、仿生人伦理和虚拟意识等前沿主题。他的作品以深刻的哲学思考和令人惊叹的世界观构建而著称，曾获三次星云奖和两次雨果奖提名。</p>
            
            <p>在移居火星之前，Daxon曾是地球联邦大学的人工智能伦理研究员，这段经历为他的写作提供了丰富的素材。他的作品被翻译成27种语言，在地球、火星和木卫二的图书馆中均有收藏。</p>
            
            <p>作为最早一批选择火星永久居留的作家之一，Daxon的创作深受红色星球独特环境的影响。他的工作室位于奥林匹斯山山脚，这里的低重力和壮观的火山景观为他的想象力提供了无尽的灵感。</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-lg font-orbitron text-white mb-2">教育背景</h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <i className="fa fa-graduation-cap text-neon-blue mr-2"></i>
                    <span>地球联邦大学 - 人工智能伦理博士</span>
                  </li>
                  <li className="flex items-center">
                    <i className="fa fa-graduation-cap text-neon-blue mr-2"></i>
                    <span>月面学院 - 量子计算硕士</span>
                  </li>
                  <li className="flex items-center">
                    <i className="fa fa-graduation-cap text-neon-blue mr-2"></i>
                    <span>火星大学 - 文学创作学士</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-orbitron text-white mb-2">代表作品</h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <i className="fa fa-book text-neon-blue mr-2"></i>
                    <span>《红色沙漠中的蓝调》(2045)</span>
                  </li>
                  <li className="flex items-center">
                    <i className="fa fa-book text-neon-blue mr-2"></i>
                    <span>《仿生人梦见电子沙粒吗？》(2048)</span>
                  </li>
                  <li className="flex items-center">
                    <i className="fa fa-book text-neon-blue mr-2"></i>
                    <span>《量子灵魂》(2051，创作中)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#" className="px-4 py-2 bg-dark-elevated hover:bg-neon-blue/10 text-neon-blue border border-neon-blue rounded-lg transition-all duration-300">
              <i className="fa fa-globe mr-2"></i> 个人网站
            </a>
            <a href="#" className="px-4 py-2 bg-dark-elevated hover:bg-neon-purple/10 text-neon-purple border border-neon-purple rounded-lg transition-all duration-300">
              <i className="fa fa-twitter mr-2"></i> @DaxonRei
            </a>
            <a href="#" className="px-4 py-2 bg-dark-elevated hover:bg-neon-pink/10 text-neon-pink border border-neon-pink rounded-lg transition-all duration-300">
              <i className="fa fa-instagram mr-2"></i> @daxon_rei
            </a>
            <a href="#" className="px-4 py-2 bg-dark-elevated hover:bg-white/10 text-white border border-white rounded-lg transition-all duration-300">
              <i className="fa fa-envelope mr-2"></i> 联系我
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
    