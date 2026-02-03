
import React from 'react';
import { BOOK_INFO } from '../constants';

const PurchaseCTA: React.FC = () => {
  return (
    <section className="py-24 bg-black border-t border-gray-900">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/3 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-red-900 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src={BOOK_INFO.cover} 
              alt="Book Cover" 
              className="relative w-64 md:w-80 shadow-2xl rounded-sm transform hover:rotate-2 transition-transform duration-500" 
            />
          </div>
        </div>

        <div className="md:w-2/3">
          <h2 className="text-4xl font-calligraphy text-white mb-4 tracking-widest">{BOOK_INFO.title}</h2>
          <p className="text-red-700 font-bold mb-6 tracking-[0.3em]">作者：{BOOK_INFO.author}</p>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-xl">
            {BOOK_INFO.description}
            《三国演义》不仅是文学瑰宝，更是管理学、博弈论与决策论的经典案例集。
            千百年来，上至王侯将相，下至黎民百姓，无不从中汲取智慧。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={BOOK_INFO.buyLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-10 py-4 bg-red-800 hover:bg-red-700 text-white text-center font-bold tracking-widest rounded-sm transition-all shadow-lg hover:shadow-red-900/20"
            >
              立即典藏
            </a>
            <a 
              href={BOOK_INFO.ebookLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-10 py-4 bg-transparent border border-gray-700 hover:border-red-800 hover:text-red-500 text-gray-400 text-center font-bold tracking-widest rounded-sm transition-all"
            >
              在线阅读
            </a>
            <div className="flex items-center gap-4 px-6 py-4 bg-gray-900/50 border border-gray-800 rounded-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/30/30?random=${i+10}`} className="w-8 h-8 rounded-full border-2 border-black" alt="avatar" />
                ))}
              </div>
              <span className="text-gray-500 text-xs">千万读者共赏经典</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurchaseCTA;
