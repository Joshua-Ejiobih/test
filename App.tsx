
import React, { useState, useEffect, useCallback } from 'react';
import { Greeting } from './types';
import { generateBeautifulGreeting } from './services/geminiService';
import BackgroundBlobs from './components/BackgroundBlobs';

const App: React.FC = () => {
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGreeting = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const newGreeting = await generateBeautifulGreeting();
      setGreeting(newGreeting);
    } catch (err) {
      setError("The silence is beautiful, but the greeting failed to load.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGreeting();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main 
      className="relative min-h-screen w-full flex flex-col items-center justify-center transition-colors duration-1000 p-6"
      style={{ backgroundColor: greeting?.themeColor || '#F8FAFC' }}
    >
      <BackgroundBlobs color={greeting?.accentColor || '#CBD5E1'} />
      
      <div className="max-w-2xl w-full text-center space-y-8 z-10">
        <header className="absolute top-8 left-0 right-0 flex justify-center">
            <span 
              className="text-xs tracking-[0.3em] uppercase opacity-50 font-medium"
              style={{ color: greeting?.accentColor }}
            >
              Ethereal Greetings
            </span>
        </header>

        <div className="transition-all duration-700 ease-out transform translate-y-0 opacity-100">
          {loading ? (
            <div className="flex flex-col items-center space-y-4">
              <div 
                className="w-12 h-12 border-2 rounded-full animate-spin border-t-transparent"
                style={{ borderColor: `${greeting?.accentColor || '#000'}33`, borderTopColor: greeting?.accentColor || '#000' }}
              ></div>
              <p className="font-serif italic text-lg opacity-40">Whispering to the stars...</p>
            </div>
          ) : (
            <>
              {error ? (
                <div className="space-y-4">
                  <p className="text-xl font-serif">{error}</p>
                  <button 
                    onClick={fetchGreeting}
                    className="px-6 py-2 rounded-full border border-slate-300 hover:bg-white/50 transition-all"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <h1 
                    className="text-7xl md:text-9xl font-serif italic font-bold tracking-tight"
                    style={{ color: greeting?.accentColor }}
                  >
                    {greeting?.text}
                  </h1>
                  <div className="space-y-2">
                    <p 
                      className="text-xl md:text-2xl font-light tracking-wide max-w-lg mx-auto leading-relaxed"
                      style={{ color: greeting?.accentColor, opacity: 0.8 }}
                    >
                      {greeting?.subtext}
                    </p>
                    <p 
                      className="text-sm uppercase tracking-widest font-semibold"
                      style={{ color: greeting?.accentColor, opacity: 0.4 }}
                    >
                      — {greeting?.language} —
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <footer className="pt-12">
          <button
            onClick={fetchGreeting}
            disabled={loading}
            className="group relative inline-flex items-center justify-center px-8 py-3 font-medium tracking-wide transition-all duration-300 bg-white/20 backdrop-blur-md border rounded-full hover:bg-white/40 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            style={{ 
              color: greeting?.accentColor,
              borderColor: `${greeting?.accentColor}33`
            }}
          >
            <span className="relative z-10 flex items-center">
              Discover Another
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </footer>
      </div>

      <div className="absolute bottom-8 text-[10px] uppercase tracking-[0.2em] opacity-30 flex gap-4">
        <span>Curated by AI</span>
        <span>•</span>
        <span>Designed for Serenity</span>
      </div>
    </main>
  );
};

export default App;
