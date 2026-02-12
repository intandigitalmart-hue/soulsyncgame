
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { CategoryType, QuestionCard } from './types';
import { CATEGORIES, QUESTIONS } from './constants';
import Button from './components/Button';
import CardDisplay from './components/CardDisplay';
import { playClickSound, playPopSound } from './utils/sounds';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<number[]>([]);
  
  useEffect(() => {
    setHearts(Array.from({ length: 15 }, (_, i) => i));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {hearts.map((i) => (
        <div
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${10 + Math.random() * 10}s`
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'menu' | 'playing'>('menu');
  const [showRules, setShowRules] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(CategoryType.PINK);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionCard | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter(q => q.category === selectedCategory);
  }, [selectedCategory]);

  const getNextQuestion = useCallback(() => {
    const available = filteredQuestions.filter(q => !history.includes(q.id));
    
    let next: QuestionCard;
    if (available.length === 0) {
      setHistory([]);
      next = filteredQuestions[Math.floor(Math.random() * filteredQuestions.length)];
    } else {
      next = available[Math.floor(Math.random() * available.length)];
    }

    setCurrentQuestion(next);
    setHistory(prev => [...prev, next.id]);
    playPopSound();
  }, [filteredQuestions, history]);

  const startGame = (type: CategoryType) => {
    playClickSound();
    setSelectedCategory(type);
    setGameState('playing');
    const initialQuestions = QUESTIONS.filter(q => q.category === type);
    const initial = initialQuestions[Math.floor(Math.random() * initialQuestions.length)];
    setCurrentQuestion(initial);
    setHistory([initial.id]);
  };

  const goBack = () => {
    playClickSound();
    setGameState('menu');
    setHistory([]);
    setCurrentQuestion(null);
  };

  const toggleRules = () => {
    playClickSound();
    setShowRules(!showRules);
  };

  if (gameState === 'playing') {
    const categoryInfo = CATEGORIES[selectedCategory];

    return (
      <div className="min-h-screen bg-rose-950 flex flex-col items-center justify-center p-6 relative">
        <FloatingHearts />
        <div className={`fixed inset-0 bg-gradient-to-br from-rose-950 via-red-950 to-black opacity-95 pointer-events-none`}></div>
        
        <div className="relative z-10 w-full max-w-lg flex flex-col items-center gap-10">
          <div className="flex justify-between w-full items-center mb-4">
            <button 
              onClick={goBack}
              className="p-3 text-rose-200 hover:text-white transition-colors flex items-center gap-2 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-medium">Back</span>
            </button>
            <div className="text-rose-400 font-bold bg-rose-900/60 px-4 py-1.5 rounded-full border border-rose-800/50 backdrop-blur-md text-sm shadow-xl">
              {history.length} / {filteredQuestions.length} Cards
            </div>
          </div>

          <CardDisplay 
            question={currentQuestion} 
            category={categoryInfo}
            onNext={getNextQuestion}
          />

          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-rose-100/80 text-lg font-medium tracking-wide animate-pulse">
              Ketuk kartu untuk memulai obrolan berikutnya.
            </h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-950 text-white flex flex-col items-center p-8 relative overflow-hidden">
      <FloatingHearts />
      
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px]"></div>

      {/* Header */}
      <header className="mt-8 mb-12 text-center z-10">
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-rose-500 to-red-600 flex items-center justify-center shadow-2xl shadow-rose-500/40 floating relative">
             <div className="absolute inset-0 bg-white opacity-20 blur-sm rounded-3xl animate-pulse"></div>
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white relative z-10" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <h1 className="text-6xl md:text-7xl font-serif font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-rose-200">
          Soul Sync
        </h1>
        <p className="text-rose-200/70 text-lg max-w-xs mx-auto font-medium">Valentine Edition 2026</p>
        
        <button 
          onClick={toggleRules}
          className="mt-6 px-6 py-2.5 bg-rose-900/40 border border-rose-800/50 rounded-full text-xs font-bold tracking-[0.2em] uppercase text-rose-300 hover:bg-rose-800/60 transition-all backdrop-blur-sm shadow-lg active:scale-95"
        >
          {showRules ? "Tutup Aturan" : "Cara Bermain"}
        </button>
      </header>

      {/* Rules Section */}
      {showRules && (
        <div className="w-full max-w-xl mb-8 p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] z-10 animate-reveal shadow-2xl max-h-[70vh] overflow-y-auto">
          <h3 className="text-rose-400 font-bold uppercase tracking-[0.2em] text-xs mb-8 text-center sticky top-0 bg-rose-950/20 backdrop-blur-md py-2">Cara Bermain</h3>
          <ul className="space-y-6 text-sm text-rose-100/90 leading-relaxed">
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-[10px] font-bold text-rose-400 flex-shrink-0 mt-1">01</div>
              <p>Duduklah dengan posisi saling berhadapan di tempat yang nyaman dan tenang. Siapkan camilan atau minuman favorit dan <strong>most important:</strong> simpan ponsel jauh-jauh. Fokusnya cuma aku dan kamu.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-[10px] font-bold text-rose-400 flex-shrink-0 mt-1">02</div>
              <p><strong>Let's start:</strong> Mulailah dengan kategori soft dan mainkan secara bergantian masing-masing sebanyak 2 kali.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-[10px] font-bold text-rose-400 flex-shrink-0 mt-1">03</div>
              <p><strong>Menyelam Lebih Dalam:</strong> Setelah selesai dengan kategori soft lanjutkan dengan Kategori deep sebanyak masing-masing 2 kali dan lakukan itu berulang. Ketika masuk kategori deep, dengarkan tanpa memotong pembicaraan.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-[10px] font-bold text-rose-400 flex-shrink-0 mt-1">04</div>
              <p><strong>Beri Kejutan:</strong> Kategori challenge bisa dimainkan kapan saja di tengah permainan jika suasana terasa terlalu serius atau butuh sedikit aksi fisik/lucu.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-[10px] font-bold text-rose-400 flex-shrink-0 mt-1">05</div>
              <p><strong>Hak Pass:</strong> Setiap orang punya 1 kali kesempatan "Pass" jika merasa belum siap menjawab pertanyaan tertentu. Gunakan dengan bijak!</p>
            </li>
          </ul>
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-rose-200/70 text-sm italic mb-4">
              Ingat! Tujuan dari game ini adalah untuk lebih mengenal, menghargai, dan mempererat koneksi antara kita. Tidak ada jawaban salah, yang ada hanya kejujuran.
            </p>
            <p className="text-rose-400 font-bold tracking-widest uppercase text-xs animate-pulse">
              Ready to play? Let's shuffle it!
            </p>
          </div>
        </div>
      )}

      {/* Category Selection */}
      {!showRules && (
        <main className="w-full max-w-md space-y-5 z-10 animate-reveal">
          <div className="grid grid-cols-1 gap-4">
            {Object.values(CATEGORIES).map((cat) => (
              <button
                key={cat.type}
                onClick={() => startGame(cat.type)}
                className="group relative w-full p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-[2.5rem] hover:border-white/30 transition-all duration-300 text-left overflow-hidden active:scale-95 shadow-xl"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 transition-opacity group-hover:opacity-40 ${cat.colorClass}`}></div>
                
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br ${cat.bgGradient} group-hover:scale-110 transition-transform duration-500`}>
                    {cat.type === CategoryType.PINK && "💖"}
                    {cat.type === CategoryType.PURPLE && "🌹"}
                    {cat.type === CategoryType.ORANGE && "✨"}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-rose-100 transition-colors">{cat.label}</h3>
                    <p className="text-rose-200/50 text-sm">{cat.description}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="mt-auto py-8 text-rose-300/30 text-[10px] font-bold tracking-[0.4em] uppercase z-10 text-center">
        Sync Your Souls • Valentine Edition 2026
      </footer>
    </div>
  );
};

export default App;
