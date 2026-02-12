
import React, { useState, useEffect } from 'react';
import { QuestionCard, CategoryInfo } from '../types';
import { playFlipSound } from '../utils/sounds';

interface CardDisplayProps {
  question: QuestionCard | null;
  category: CategoryInfo;
  onNext: () => void;
}

const CardDisplay: React.FC<CardDisplayProps> = ({ question, category, onNext }) => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [displayQuestion, setDisplayQuestion] = useState<QuestionCard | null>(question);
  const [contentKey, setContentKey] = useState(0);

  useEffect(() => {
    if (question && question.id !== displayQuestion?.id) {
      // Trigger flip to back
      setIsFlipping(true);
      
      // Halfway through (when the card is perpendicular to the viewer)
      const timer = setTimeout(() => {
        setDisplayQuestion(question);
        setContentKey(prev => prev + 1);
        setIsFlipping(false);
      }, 400); // Slightly longer for more "weight"
      
      return () => clearTimeout(timer);
    }
  }, [question, displayQuestion]);

  const handleCardClick = () => {
    if (isFlipping) return;
    playFlipSound();
    onNext();
  };

  return (
    <div 
      className="relative w-full max-w-sm aspect-[3/4] cursor-pointer perspective-1000 group active:scale-[0.96] transition-transform duration-200"
      onClick={handleCardClick}
    >
      <div 
        className={`relative w-full h-full transition-all duration-[800ms] transform-style-3d ${
          isFlipping ? 'rotate-y-180 scale-110' : 'rotate-y-0 scale-100'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        {/* FRONT SIDE (Question Content) */}
        <div className={`absolute inset-0 rounded-[2.5rem] p-10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-[6px] ${category.borderColor} bg-white flex flex-col items-center justify-center text-center overflow-hidden backface-hidden z-20`}>
          
          {/* Animated Background Gradients */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/40 to-transparent opacity-50 z-0"></div>
          <div className={`absolute -top-24 -left-24 w-64 h-64 rounded-full ${category.colorClass} opacity-[0.08] blur-3xl`}></div>
          <div className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full ${category.colorClass} opacity-[0.08] blur-3xl`}></div>

          {/* Category Badge */}
          <div className={`relative z-10 mb-10 px-6 py-2 rounded-full text-[10px] font-black tracking-[0.3em] uppercase ${category.colorClass} text-white shadow-xl shadow-black/5`}>
            {category.label}
          </div>

          {/* Question Text */}
          <div 
            key={contentKey}
            className={`relative z-10 flex flex-col items-center justify-center h-48 w-full ${!isFlipping ? 'animate-reveal' : 'opacity-0'}`}
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 leading-[1.4] px-2">
              {displayQuestion?.text || "..."}
            </h2>
          </div>

          {/* Decorative Elements */}
          <div className="mt-8 flex items-center gap-3 relative z-10">
            <div className={`w-2 h-2 rounded-full ${category.colorClass} opacity-40`}></div>
            <div className={`w-3 h-3 rounded-full ${category.colorClass} opacity-20`}></div>
            <div className={`w-2 h-2 rounded-full ${category.colorClass} opacity-40`}></div>
          </div>

          {/* Hint Footer */}
          <div className="absolute bottom-10 left-0 w-full text-center z-10">
             <p className="text-slate-300 text-[10px] font-black tracking-[0.3em] uppercase animate-pulse">
              Tap for Next Card
            </p>
          </div>
        </div>

        {/* BACK SIDE (Decorative Backing) */}
        <div className={`absolute inset-0 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-[8px] border-rose-900/40 bg-rose-950 flex flex-col items-center justify-center text-center overflow-hidden rotate-y-180 backface-hidden z-10`}>
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-tr from-rose-600 to-red-800 flex items-center justify-center shadow-2xl mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white/90" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-rose-100/30 font-serif text-xl font-bold tracking-[0.2em] uppercase italic">Soul Sync</h3>
        </div>
      </div>
    </div>
  );
};

export default CardDisplay;
