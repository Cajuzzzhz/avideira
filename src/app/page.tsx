"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { VERDADEIROS_NOMES } from "@/lib/names";
import useSound from "use-sound";

export default function Home() {
  const [input, setInput] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [error, setError] = useState(false);
  
  // Dividimos a transição em dois tempos
  const [isBleeding, setIsBleeding] = useState(false); 
  const [isFadingOut, setIsFadingOut] = useState(false); 
  
  const [ambientStarted, setAmbientStarted] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [playErrorSound, { stop: stopErrorSound }] = useSound("/audio/error.mp3", { volume: 0.8 });
  const [playAmbient, { stop: stopAmbient }] = useSound("/audio/ambient.mp3", { volume: 0.3, loop: true });

  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(true), 1500);
    return () => { clearTimeout(timer); stopAmbient(); };
  }, [stopAmbient]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);
    if (value.length > 0 && !ambientStarted) {
      playAmbient();
      setAmbientStarted(true);
    }
  };

  useEffect(() => {
    const keepFocus = () => { if (!error && !isBleeding) inputRef.current?.focus(); };
    if (showPrompt) {
      keepFocus();
      window.addEventListener("click", keepFocus);
    }
    return () => window.removeEventListener("click", keepFocus);
  }, [showPrompt, error, isBleeding]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || error || isBleeding) return;
    const formattedInput = input.trim().toUpperCase();
    const target = VERDADEIROS_NOMES[formattedInput];

    if (target) {
      if (target.type === "JOGADOR") {
        stopAmbient(); // Corta a música na hora
        setIsBleeding(true); // O texto fica vermelho e a caixa some
        
        // Espera 2.5 segundos para a pessoa absorver o texto vermelho
        setTimeout(() => {
          setIsFadingOut(true); // A tela começa a ficar preta
        }, 2500);

        // Espera mais 3 segundos (tempo da tela preta completar) e muda de página
        setTimeout(() => {
          router.push(target.route);
        }, 5500);
      } else {
        router.push(target.route);
      }
    } else {
      playErrorSound(); 
      setError(true);
      setInput("");
      setTimeout(() => { setError(false); stopErrorSound(); }, 1200);
    }
  };

  const renderGlitchText = (text: string) => {
    return text.split("").map((char, i) => {
      if (char === " ") return <span key={i}>&nbsp;</span>;
      const isSymbol = Math.random() > 0.6;
      return <span key={i} className={isSymbol ? "font-wingdings opacity-90" : "font-inherit"}>{char}</span>;
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full select-none overflow-hidden bg-transparent">
      
      {/* Camada da Tela Preta (Agora ligada ao isFadingOut) */}
      <div 
        className={`fixed inset-0 bg-black z-50 pointer-events-none transition-opacity duration-[3000ms] ease-in-out ${
          isFadingOut ? "opacity-100" : "opacity-0"
        }`} 
      />

      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={error ? {
              x: [0, -2, 2, -1, 0],
              y: [0, 1, -1, 0],
              filter: ["contrast(100%)", "contrast(150%)", "contrast(100%)"],
            } : { opacity: 1 }}
            transition={error ? { duration: 0.1, repeat: Infinity } : { duration: 2 }}
            className="w-full flex flex-col items-center gap-10"
          >
            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-12">
              
              <h1 
                className={`text-4xl md:text-4xl lg:text-5xl tracking-[0.15em] text-center uppercase font-bold transition-none ${
                  error ? "text-[#700]" : "text-white/70 text-chromatic"
                }`}
              >
                {error ? renderGlitchText("ESSE NOME NÃO EXISTE") : (
                  <>
                    O SEU <span 
                      // Transição ligada ao isBleeding
                      className={`transition-colors duration-[2000ms] ease-in ${
                        isBleeding ? "text-[#8b0000] drop-shadow-[0_0_15px_rgba(139,0,0,0.8)]" : ""
                      }`}
                    >
                      VERDADEIRO
                    </span> NOME
                  </>
                )}
              </h1>
              
              {/* Caixa some assim que isBleeding for true, limpando a tela */}
              <div 
                className="relative w-full max-w-xl flex justify-center transition-opacity duration-1000 ease-in-out" 
                style={{ opacity: isBleeding ? 0 : 1 }}
              >
                <input
                  id="true-name"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={handleInputChange}
                  className={`w-full h-24 bg-black border-2 text-center text-4xl uppercase tracking-[0.2em] text-white focus:outline-none transition-all duration-200 slow-caret ${
                    error ? "border-[#700] bg-red-950/10 cursor-not-allowed" : "border-white/10 focus:border-white/30"
                  }`}
                  autoComplete="off"
                  spellCheck="false"
                  disabled={error || isBleeding} 
                />

                {!error && !isBleeding && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 text-4xl tracking-[0.2em] uppercase">{input}</span>
                    <div className="w-[3px] h-[40px] bg-white cursor-blink ml-1 opacity-60" />
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}