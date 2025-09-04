import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { JournalEntry } from '@/types';

interface JournalSectionProps {
  entries: JournalEntry[];
}

const JournalSection: React.FC<JournalSectionProps> = ({ entries }) => {
  return (
    <section id="journal" className="py-12 md:py-20">
      <div className="mb-12">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-orbitron font-bold mb-2 text-white">
          <span className="text-neon-blue">创作</span> 日记
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mb-4"></div>
        <p className="text-gray-400 max-w-2xl">记录创作过程中的灵感闪现、挫折与突破，以及对未来世界的思考片段。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {entries.map((entry) => (
          <article key={entry.id} className="bg-dark-card rounded-lg overflow-hidden border border-neon-blue/30 hover:border-neon-blue/70 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-lg hover:shadow-neon-blue/20">
            <div className="h-48 overflow-hidden relative">
              <Image 
                src={entry.imageUrl} 
                alt={entry.title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-neon-blue font-pixel">{entry.date}</span>
                <span className="text-xs text-gray-400">{entry.category}</span>
              </div>
              <h3 className="text-xl font-orbitron font-semibold mb-3 text-white">{entry.title}</h3>
              <p className="text-gray-300 mb-4 line-clamp-3">{entry.excerpt}</p>
              <Link href={`/journal/${entry.id}`} className="inline-flex items-center text-neon-blue hover:text-neon-purple transition-colors duration-300">
                阅读全文 <i className="fa fa-long-arrow-right ml-2"></i>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/journal" className="inline-block px-8 py-3 bg-dark-elevated hover:bg-neon-blue/10 text-neon-blue border border-neon-blue rounded-lg transition-all duration-300">
          查看更多日记 <i className="fa fa-chevron-right ml-2"></i>
        </Link>
      </div>
    </section>
  );
};

export default JournalSection;