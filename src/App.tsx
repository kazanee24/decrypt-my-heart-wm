import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock } from 'lucide-react';
import TextHeart from './components/TextHeart';

const Typewriter = ({ text, delay = 50, onComplete }: { text: string, delay?: number, onComplete?: () => void }) => {
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    let index = 0;
    setCurrentText("");
    
    const interval = setInterval(() => {
      if (index < text.length) {
        setCurrentText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, delay);

    return () => clearInterval(interval);
  }, [text, delay, onComplete]);

  return <span className="font-mono">{currentText}</span>;
};

export default function App() {
  const [stage, setStage] = useState<'console' | 'reveal'>('console');
  const [consoleFinished, setConsoleFinished] = useState(false);

  const handleGlobalClick = useCallback(() => {
    if (stage === 'console' && consoleFinished) {
      setStage('reveal');
    }
  }, [stage, consoleFinished]);

  const handleReEncrypt = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setConsoleFinished(false);
    setStage('console');
  }, []);

  return (
    <div 
      onClick={handleGlobalClick}
      className={`relative min-h-screen w-full flex items-center justify-center bg-[#050505] selection:bg-pink-deep/30 overflow-hidden ${
        stage === 'console' && consoleFinished ? 'cursor-pointer' : ''
      }`}
    >
      <div className="scanline pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {stage === 'console' ? (
          <motion.div
            key="console"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl p-8 font-mono text-sm md:text-base text-white/80 z-20"
          >
            <div className="space-y-3">
              <div className="flex gap-2 text-pink-soft/60">
                <span>[system]</span>
                <Typewriter 
                  text="Initializing heart.PROTOCOL_v2.0..." 
                  delay={25} 
                  onComplete={() => setConsoleFinished(true)}
                />
              </div>
              
              <div className="flex gap-2 h-6 items-center">
                <span>[status]</span>
                {consoleFinished && (
                  <motion.span 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-green-400 font-bold tracking-wider text-xs bg-green-500/10 px-1.5 py-0.5 rounded"
                  >
                    READY
                  </motion.span>
                )}
              </div>

              {consoleFinished && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="pt-6 flex flex-col items-start gap-5"
                >
                  <p className="text-white/40 italic text-xs md:text-sm">
                    {">"} One encrypted package found for you.
                  </p>
                  
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setStage('reveal');
                    }}
                    className="group flex items-center gap-3 px-5 py-2.5 border border-pink-deep/30 bg-pink-deep/5 hover:bg-pink-deep/10 text-pink-soft transition-all duration-300 rounded cursor-pointer"
                  >
                    <Lock size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                    <span className="font-mono tracking-widest uppercase text-xs">Decrypt Message</span>
                    <span className="terminal-cursor inline-block w-1 h-3 ml-1" />
                  </button>
                  
                  <p className="text-[10px] text-white/20 animate-pulse tracking-wide select-none">
                    (or click anywhere to skip)
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden select-none"
          >
            <TextHeart />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="z-20 text-center px-4"
            >
              <h2 className="text-pink-deep font-mono text-xl md:text-2xl tracking-[0.4em] uppercase glow-text mb-3">
                Decrypted
              </h2>
              <div className="w-16 h-px bg-pink-deep/40 mx-auto mb-8" />
              
              <button
                type="button"
                onClick={handleReEncrypt}
                className="text-white/30 hover:text-pink-soft/80 transition-colors uppercase text-[10px] tracking-[0.2em] font-mono border border-white/5 hover:border-pink-soft/20 px-3 py-1.5 rounded bg-black/20 backdrop-blur-xs cursor-pointer"
              >
                Re-encrypt
              </button>
            </motion.div>

            <div className="absolute top-8 left-8 text-[10px] font-mono text-white/20 uppercase tracking-widest space-y-1.5 hidden sm:block">
              <div>ln: 420</div>
              <div>id: 0xDEADBEEF</div>
              <div>type: organic_emotion</div>
            </div>
            
            <div className="absolute bottom-8 right-8 text-[10px] font-mono text-white/20 uppercase tracking-widest hidden sm:block">
              heart_reveal // success
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
