
import React from 'react';
import { FEATURED_CHARACTERS, OTHER_CHARACTERS } from '../constants';
import { Character } from '../types';

interface CharacterShowcaseProps {
  onSelectCharacter: (char: Character | Partial<Character>) => void;
}

const CharacterShowcase: React.FC<CharacterShowcaseProps> = ({ onSelectCharacter }) => {
  return (
    <section className="py-24 bg-[#111] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-calligraphy text-red-700 mb-4 tracking-widest">三绝千秋</h2>
          <p className="text-gray-500 tracking-[0.2em]">忠、智、奸——三国灵魂人物的艺术巅峰</p>
        </div>

        {/* Featured Absolutes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {FEATURED_CHARACTERS.map((char, index) => (
            <div 
              key={index}
              onClick={() => onSelectCharacter(char)}
              className="group relative h-[600px] bg-black border border-gray-800 overflow-hidden rounded-sm hover:border-red-900 transition-all duration-700 cursor-pointer block"
            >
              <div className="absolute inset-0 opacity-50 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0">
                <img src={char.image} alt={char.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform group-hover:-translate-y-4 transition-transform duration-500">
                <span className="px-3 py-1 bg-red-950/40 text-red-500 text-xs tracking-widest uppercase rounded-sm border border-red-900/30 mb-4 inline-block">
                  {char.tag}
                </span>
                <h3 className="text-4xl font-calligraphy text-white mb-2">{char.name}</h3>
                <p className="text-red-700 text-sm mb-4 font-bold tracking-widest">{char.title}</p>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 leading-relaxed">
                  {char.description}
                </p>
                <div className="mt-6 flex items-center text-xs text-red-900 font-bold tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all duration-700">
                  查看生平故事 <span className="ml-2">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Major Characters Grid */}
        <div className="border-t border-gray-900 pt-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-calligraphy text-gray-400 mb-4 tracking-widest">群英谱</h2>
            <p className="text-gray-600 text-sm tracking-widest">天下英雄，唯使君与操耳</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {OTHER_CHARACTERS.map((char, index) => (
              <div 
                key={index}
                onClick={() => onSelectCharacter(char)}
                className="group cursor-pointer p-6 bg-black/40 border border-gray-900 hover:border-red-900/50 rounded-sm transition-all duration-500 text-center"
              >
                <h4 className="text-xl font-calligraphy text-gray-300 group-hover:text-red-500 transition-colors mb-1">
                  {char.name}
                </h4>
                <p className="text-[10px] text-gray-600 tracking-widest uppercase group-hover:text-gray-400">
                  {char.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CharacterShowcase;
