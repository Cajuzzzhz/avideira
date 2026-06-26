"use client";

import { motion } from "framer-motion";

interface VideoCardProps {
  titulo: string;
  palavraChave: string;
  onClick: () => void;
}

export default function VideoCard({ titulo, palavraChave, onClick }: VideoCardProps) {
  return (
    <motion.div 
      className="flex flex-col gap-3 w-full"
      whileHover="hover" // Ativa as animações de hover do Framer Motion
      initial="rest"
    >
      {/* O Retângulo do Player */}
      <motion.div
        onClick={onClick}
        variants={{
          rest: { scale: 1, borderColor: "rgba(255, 255, 255, 0.4)" },
          hover: { scale: 1.05, borderColor: "#8b0000" } // Fica maior e vermelho no hover
        }}
        transition={{ duration: 0.3 }}
        className="relative w-full aspect-video bg-black border-2 flex items-center justify-center cursor-pointer overflow-hidden group"
      >
        {/* Vídeo de Estática de fundo */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen pointer-events-none"
        >
          <source src="/videos/noise.mp4" type="video/mp4" />
        </video>

        {/* Palavra-Chave no Centro */}
        <motion.span 
          variants={{
            rest: { color: "rgba(255, 255, 255, 0.6)", textShadow: "0px 0px 0px rgba(0,0,0,0)" },
            hover: { color: "#8b0000", textShadow: "0px 0px 15px rgba(139,0,0,0.8)" }
          }}
          className="relative z-10 font-mono text-2xl md:text-3xl tracking-[0.3em] uppercase transition-colors duration-300 font-bold"
        >
          {palavraChave}
        </motion.span>
      </motion.div>

      {/* Título do Vídeo em baixo */}
      <motion.p 
        variants={{
          rest: { color: "rgba(255, 255, 255, 0.4)" },
          hover: { color: "#e0115f" } // Rosa metálico no título ao passar o mouse
        }}
        className="font-mono text-sm tracking-widest uppercase transition-colors duration-300"
      >
        {titulo}
      </motion.p>
    </motion.div>
  );
}