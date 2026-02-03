
import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import HistoryTimeline from './components/HistoryTimeline';
import CharacterShowcase from './components/CharacterShowcase';
import PowerDynamics from './components/PowerDynamics';
import GeminiConsultant from './components/GeminiConsultant';
import PurchaseCTA from './components/PurchaseCTA';
import Footer from './components/Footer';
import BioModal from './components/BioModal';
import { Character } from './types';

const App: React.FC = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | Partial<Character> | null>(null);

  useEffect(() => {
    // Simple scroll reveal implementation
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
      el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Hero />
      
      <div className="reveal">
        <HistoryTimeline />
      </div>

      <div className="reveal">
        <CharacterShowcase onSelectCharacter={setSelectedCharacter} />
      </div>

      <div className="reveal">
        <PowerDynamics />
      </div>

      <div className="reveal">
        <GeminiConsultant />
      </div>

      <div className="reveal">
        <PurchaseCTA />
      </div>

      <Footer />

      <BioModal 
        character={selectedCharacter} 
        onClose={() => setSelectedCharacter(null)} 
      />
      
      {/* Global CSS Animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
