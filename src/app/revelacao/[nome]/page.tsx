"use client";

import { useEffect, useState, useMemo, use } from "react";
import { useRouter } from "next/navigation";
import { VT323 } from "next/font/google";

const pixelFont = VT323({ subsets: ["latin"], weight: "400" });

const VERSICULOS: Record<string, string> = {
  estella: "IN INIQUITATIBUS PATRUM SUORUM TABESCENT.",
  ricardo: "DOMINUS DEDIT, DOMINUS ABSTULIT.",
  cristian: "MIHI VINDICTA: EGO RETRIBUAM, DICIT DOMINUS."
};

export default function CutsceneJogador({ params }: { params: Promise<{ nome: string }> }) {
  const router = useRouter();
  
  const resolvedParams = use(params);
  const nomeFormatado = resolvedParams.nome.toLowerCase();
  
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const lines = useMemo(() => [
    "AINDA NÃO...",
    "...VOCÊ AINDA VESTE UMA MÁSCARA.",
    VERSICULOS[nomeFormatado] || "NIHIL ENIM EST ABSCONDITUM, QUOD NON MANIFESTETUR."
  ], [nomeFormatado]);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      const timeout = setTimeout(() => {
        router.push("/arquivos");
      }, 3500); // Espera 3.5 segundos na tela preta antes de mudar de página
      return () => clearTimeout(timeout);
    }

    const setupTimeout = setTimeout(() => {
      setDisplayedText("");
      setIsTyping(true);

      let charIndex = 0;
      const currentLine = lines[currentLineIndex];

      const typingInterval = setInterval(() => {
        if (charIndex < currentLine.length) {
          setDisplayedText(currentLine.substring(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
          
          // Tempo que a frase fica parada na tela antes de ir para a próxima
          setTimeout(() => {
            setCurrentLineIndex((prev) => prev + 1);
          }, 3000); 
        }
      }, 150); // <--- ALTERADO AQUI: De 60 para 150 (Muito mais lento e dramático)

      return () => clearInterval(typingInterval);
    }, 0);

    return () => clearTimeout(setupTimeout);
  }, [currentLineIndex, lines, router]);

  return (
    <div className={`fixed inset-0 z-99999 bg-black flex flex-col items-center justify-center p-8 ${pixelFont.className}`}>
      <div className="w-full max-w-4xl text-center h-40 flex items-center justify-center">
        <p 
          className="text-white text-3xl md:text-5xl lg:text-6xl uppercase tracking-[0.2em] leading-relaxed"
          style={{ textShadow: "2px 2px 0px rgba(0,0,0,1)" }}
        >
          {displayedText}
          {isTyping && <span className="animate-ping inline-block ml-2 w-4 h-8 bg-white" />}
        </p>
      </div>
    </div>
  );
}