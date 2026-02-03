
import React from 'react';
import { TIMELINE } from '../constants';

const HistoryTimeline: React.FC = () => {
  return (
    <section id="explore" className="py-24 bg-[#0c0c0c] relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-calligraphy text-red-700 mb-4 tracking-widest">百年烟云</h2>
          <p className="text-gray-500 tracking-[0.2em]">从黄巾起义到三分归晋的史诗巨变</p>
        </div>

        <div className="relative border-l border-gray-800 ml-4 md:ml-0 md:flex md:flex-col md:items-center">
          {TIMELINE.map((event, index) => (
            <div key={index} className="mb-12 md:w-1/2 relative">
              <div className="absolute -left-[1.65rem] md:left-1/2 md:-translate-x-1/2 top-0 w-3 h-3 bg-red-800 rounded-full border-4 border-[#0c0c0c]"></div>
              <div className={`pl-10 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12 md:ml-auto' : 'md:text-left md:pl-12 md:mr-auto'}`}>
                <span className="text-red-900 font-bold text-sm tracking-tighter">{event.year}</span>
                <h3 className="text-xl text-white font-bold my-1">{event.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm ml-auto mr-auto">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HistoryTimeline;
