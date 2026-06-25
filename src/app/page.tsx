"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { VERDADEIROS_NOMES } from "@/lib/names";

export default function Home() {
  const [input, setInput] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [error, setError] = useState(false);
  const [glitchText, setGlitchText] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  // 1. Mostrar o prompt após o delay inicial
  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // 2. Lógica de Foco: Foca sempre que o prompt aparece ou o erro some
  useEffect(() => {
    if (showPrompt && !error) {
      inputRef.current?.focus();
    }
  }, [showPrompt, error]);

  // 3. Clique Global: Se o usuário clicar em qualquer lugar, volta o foco (se não houver erro)
  useEffect(() => {
    const handleGlobalClick = () => {
      if (!error) {
        inputRef.current?.focus();
      }
    };
    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [error]);

  // 4. Efeito Scramble do Erro
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const target = "ESSE NOME NÃO EXISTE";
    
    // Usamos apenas letras e números, que na Wingdings viram símbolos puros
    const CHAR_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    if (error) {
      interval = setInterval(() => {
        const scrambled = target.split("").map(char => {
          if (char === " ") return " ";
          
          // Sorteia um caractere alfanumérico aleatório
          // Na fonte Wingdings, cada uma dessas letras é um símbolo diferente
          return CHAR_POOL[Math.floor(Math.random() * CHAR_POOL.length)];
        }).join("");
        
        setGlitchText(scrambled);
      }, 50); // Velocidade do "flicker"
    }
    return () => clearInterval(interval);
  }, [error]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || error) return;

    const formattedInput = input.trim().toUpperCase();

    if (VERDADEIROS_NOMES[formattedInput]) {
      router.push(VERDADEIROS_NOMES[formattedInput].route);
    } else {
      setError(true);
      setInput("");
      // O erro dura 1.2s
      setTimeout(() => {
        setError(false);
        // O foco voltará automaticamente pelo useEffect no passo 2
      }, 1200);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full select-none overflow-hidden bg-transparent">
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={error ? {
              x: [0, -3, 3, -2, 0],
              y: [0, 1, -1, 0],
              filter: ["contrast(100%)", "contrast(130%)", "contrast(100%)"],
            } : { opacity: 1 }}
            transition={error ? { duration: 0.1, repeat: Infinity } : { duration: 2 }}
            className="w-full flex flex-col items-center gap-10"
          >
            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-12">
              
              <h1 
                className={`text-4xl md:text-5xl lg:text-7xl tracking-[0.15em] text-center uppercase font-bold transition-none ${
                  error 
                    ? "text-[#700] font-(--font-wingdings)" 
                    : "text-white/70 text-chromatic"
                }`}
              >
                {error ? glitchText : "O SEU VERDADEIRO NOME"}
              </h1>
              
              <div className="relative w-full max-w-xl flex justify-center">
                <input
                  id="true-name"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  // Removido o onBlur forçado que causava conflito
                  className={`w-full h-24 bg-black border-2 text-center text-4xl uppercase tracking-[0.2em] text-white focus:outline-none transition-all duration-200 slow-caret ${
                    error 
                      ? "border-[#700] bg-red-950/10 cursor-not-allowed" 
                      : "border-white/10 focus:border-white/30"
                  }`}
                  autoComplete="off"
                  spellCheck="false"
                  disabled={error} 
                />

                {!error && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {/* Espaçador invisível para posicionar o cursor customizado */}
                    <span className="opacity-0 text-4xl tracking-[0.2em] uppercase">{input}</span>
                    <div className="w-[3px] h-[40px] bg-white cursor-blink ml-1 opacity-60" />
                  </div>
                )}
              </div>

              <button type="submit" className="hidden">Entrar</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}