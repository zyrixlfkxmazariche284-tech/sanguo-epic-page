
import React from 'react';
import { Character } from '../types';

interface BioModalProps {
  character: Character | Partial<Character> | null;
  onClose: () => void;
}

const BioModal: React.FC<BioModalProps> = ({ character, onClose }) => {
  if (!character) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-[#111] border border-red-900/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            {'image' in character && character.image && (
              <div className="w-32 h-48 md:w-48 md:h-64 flex-shrink-0 border border-gray-800 rounded-sm overflow-hidden">
                <img src={character.image} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt={character.name} />
              </div>
            )}
            <div className="flex-grow pt-4">
              <span className="text-red-700 text-xs tracking-[0.3em] font-bold uppercase mb-2 block">
                人物传记 · {'tag' in character ? character.tag : '群雄'}
              </span>
              <h2 className="text-5xl font-calligraphy text-white mb-4">{character.name}</h2>
              <p className="text-red-500 font-bold tracking-widest">{character.title}</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-gray-400 font-bold tracking-widest border-b border-gray-900 pb-2">生平概览</h3>
            <p className="text-gray-300 leading-[2] text-lg font-light">
              {character.bio || "该人物在乱世中书写了自己的传奇。其事迹散见于《三国演义》与《三国志》之中，影响了后世千余年的文化与精神。"}
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-900 flex justify-end">
            <button 
              onClick={onClose}
              className="px-8 py-2 border border-gray-800 hover:border-red-900 hover:text-red-500 text-gray-500 transition-all rounded-sm tracking-widest text-sm"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BioModal;
