import React from 'react';
import Link from 'next/link';
import { Concept, CoreConcept } from '@/types';

interface ConceptsSectionProps {
  concepts: Concept[];
  coreConcepts: CoreConcept[];
}

const ConceptsSection: React.FC<ConceptsSectionProps> = ({ concepts, coreConcepts }) => {
  return (
    <section id="concepts" className="py-12 md:py-20 bg-dark-elevated/50">
      <div className="mb-12">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-orbitron font-bold mb-2 text-white">
          <span className="text-neon-purple">脑洞</span> 设定
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mb-4"></div>
        <p className="text-gray-400 max-w-2xl">构建未来世界的基石，包含科技设定、社会形态、文化现象和生物改造等元素。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* 设定列表 */}
        <div className="space-y-6">
          {concepts.map((concept) => (
            <div key={concept.id} className="bg-dark-card rounded-lg p-6 border border-neon-purple/30 hover:border-neon-purple/70 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="text-neon-purple text-2xl mt-1">
                  <i className={concept.icon}></i>
                </div>
                <div>
                  <h3 className="text-xl font-orbitron font-semibold mb-2 text-white">{concept.title}</h3>
                  <p className="text-gray-300 mb-3">{concept.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {concept.tags.map((tag, index) => (
                      <span key={index} className="text-xs px-2 py-1 bg-neon-purple/20 text-neon-purple rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 特色设定 */}
        <div className="relative">
          <div className="glass-effect rounded-lg p-8 border border-neon-purple/50 border-glow-purple h-full">
            <h3 className="text-2xl font-orbitron font-bold mb-6 text-white">
              <span className="text-neon-purple animate-glow">核心</span> 世界观
            </h3>
            <div className="space-y-6">
              {coreConcepts.map((item, index) => (
                <div key={index}>
                  <h4 className="text-lg font-orbitron text-neon-purple mb-3">{item.title}</h4>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <Link href="/concepts" className="inline-block px-6 py-3 bg-neon-purple/20 hover:bg-neon-purple/30 text-neon-purple border border-neon-purple rounded-lg transition-all duration-300">
                查看完整设定集 <i className="fa fa-book ml-2"></i>
              </Link>
            </div>
          </div>
          
          {/* 装饰元素 */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-neon-purple/10 rounded-full border border-neon-purple/30 animate-pulse-slow"></div>
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-neon-pink/10 rounded-full border border-neon-pink/30 animate-pulse-slow" style={{animationDelay: '1.5s'}}></div>
        </div>
      </div>
    </section>
  );
};

export default ConceptsSection;