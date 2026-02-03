
import React from 'react';
import { HERO_POEM, BOOK_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 ink-wash-overlay z-0 opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-[#0c0c0c] z-10"></div>
      
      <div className="relative z-20 text-center px-4 max-w-4xl">
        <h2 className="text-xl md:text-2xl font-light tracking-[0.5em] text-red-700 mb-4 animate-pulse">
          {BOOK_INFO.subtitle}
        </h2>
        <h1 className="text-6xl md:text-9xl font-calligraphy text-white mb-8 tracking-wider">
          {BOOK_INFO.title}
        </h1>
        
        <div className="space-y-4 mb-12 opacity-80">
          {HERO_POEM.content.map((line, idx) => (
            <p key={idx} className="text-lg md:text-xl font-light tracking-widest text-gray-300">
              {line}
            </p>
          ))}
        </div>

        <a 
          href={BOOK_INFO.ebookLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-3 border border-red-900 bg-red-950/20 hover:bg-red-800/40 text-red-500 rounded-full transition-all duration-500 tracking-[0.2em]"
        >
          启 · 卷
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
