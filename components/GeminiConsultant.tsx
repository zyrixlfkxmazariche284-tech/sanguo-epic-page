
import React, { useState } from 'react';
import { getStrategistResponse } from '../services/geminiService';

const GeminiConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await getStrategistResponse(input);
    setResponse(result);
    setLoading(false);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#111] to-[#0c0c0c]">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="bg-red-950/10 border border-red-900/30 p-8 rounded-sm shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-calligraphy text-8xl text-red-700 pointer-events-none">
            谋
          </div>
          
          <div className="text-center mb-10">
            <h2 className="text-2xl font-calligraphy text-red-500 mb-2 tracking-widest">军师堂</h2>
            <p className="text-gray-500 text-sm">与AI战略家探讨三国的深度智慧</p>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="例如：曹操的权谋在现代有何启示？"
                className="w-full bg-black/50 border border-gray-800 rounded-sm py-4 px-6 text-gray-300 focus:outline-none focus:border-red-800 transition-colors"
              />
              <button 
                onClick={handleAsk}
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 px-6 bg-red-900 hover:bg-red-800 text-white rounded-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? '思考中...' : '询问'}
              </button>
            </div>

            {response && (
              <div className="mt-8 p-6 bg-black/40 border-l-2 border-red-800 animate-fade-in">
                <p className="text-gray-400 italic leading-loose text-sm">
                  {response}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeminiConsultant;
