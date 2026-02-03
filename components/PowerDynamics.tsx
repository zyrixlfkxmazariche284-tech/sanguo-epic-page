
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { POWER_DATA } from '../constants';

const PowerDynamics: React.FC = () => {
  return (
    <section className="py-24 bg-[#0c0c0c]">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-calligraphy text-red-700 mb-6 tracking-widest">鼎足之势</h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            东汉末年，诸侯并起。历经赤壁烈火，天下最终归于三家。
            魏据中原，占天时；蜀守天险，占地利；吴跨江淮，占人和。
            这不仅是权力的博弈，更是战略思维的极限对抗。
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-gray-800 pt-8">
            {POWER_DATA.map((p, i) => (
              <div key={i}>
                <p className="text-xs text-gray-500 mb-1">{p.name}</p>
                <p className="text-2xl font-bold text-white">{p.influence}%</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="md:w-1/2 h-[450px] w-full bg-gray-900/10 rounded-xl p-4 border border-gray-800/50 flex flex-col items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={POWER_DATA}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={8}
                dataKey="influence"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#4b5563', strokeWidth: 1 }}
                animationDuration={1500}
              >
                {POWER_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid #333', 
                  borderRadius: '4px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                }}
                itemStyle={{ color: '#e5e7eb', fontSize: '14px' }}
                labelStyle={{ display: 'none' }}
                cursor={{ fill: 'transparent' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ paddingTop: '20px', color: '#9ca3af' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default PowerDynamics;
