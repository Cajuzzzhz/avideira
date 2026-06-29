"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TODOS_ALVOS, Alvo } from "@/lib/alvos";
import { X } from "lucide-react";

export default function PurificadorDashboard({ params }: { params: Promise<{ purificador: string }> }) {
  const [alvoSelecionado, setAlvoSelecionado] = useState<Alvo | null>(null);
  const [mostrarAnexo, setShowAnexo] = useState(false);
  const resolvedParams = use(params);
  const nomePurificador = resolvedParams.purificador.toUpperCase();

  const alvosDoPurificador = TODOS_ALVOS.filter((alvo) => alvo.atribuidoA === nomePurificador);


  const pesoStatus: Record<string, number> = { "NOVO": 1, "ESPERANDO": 2, "PURIFICADO": 3 };
  const alvosOrdenados = [...alvosDoPurificador].sort((a, b) => pesoStatus[a.status] - pesoStatus[b.status]);

  const getBorderColor = (status: string) => {
    switch (status) {
      case "PURIFICADO": return "border-[#8b0000] text-[#8b0000]"; 
      case "NOVO": return "border-[#8a2be2] text-[#8a2be2]"; 
      case "ESPERANDO": return "border-[#e0115f] text-[#e0115f]"; 
      default: return "border-white/30 text-white";
    }
  };

  return (
    <div className="h-screen w-full bg-transparent p-8 md:p-16 flex flex-col items-center select-none overflow-y-auto no-scrollbar relative z-10">
      
      {/* MARCA D'ÁGUA NO FUNDO (SÍMBOLO DO CULTO) */}
      <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none opacity-5">
        <img 
          src="/images/Exaltação.png" 
          alt="Símbolo" 
          className="w-3/4 max-w-2xl object-contain mix-blend-screen" 
        />
      </div>

      <div className="w-full max-w-6xl flex flex-col gap-10 mt-10 pb-32 relative z-10">
        
        {/* GRID DE ALVOS (Interface Seca e Direta) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {alvosOrdenados.length > 0 ? (
            alvosOrdenados.map((alvo) => (
              <motion.div 
                key={alvo.id}
                whileHover={{ scale: 1.02 }}
                className={`bg-black/90 border p-8 flex flex-col justify-between h-56 transition-colors duration-300 ${getBorderColor(alvo.status).split(" ")[0]}`}
                style={{ boxShadow: `inset 0 0 15px ${getBorderColor(alvo.status).includes("8b0000") ? "rgba(139,0,0,0.15)" : getBorderColor(alvo.status).includes("8a2be2") ? "rgba(138,43,226,0.15)" : "rgba(224,17,95,0.15)"}` }}
              >
                <div>
                  <h3 className="text-3xl font-mono uppercase tracking-widest text-white/90 mb-4">
                    {alvo.nomeCivil}
                  </h3>
                  {/* Status de texto removido, fica apenas a cor e o resumo */}
                  <p className="text-white/50 font-mono text-sm leading-relaxed line-clamp-2">
                    {alvo.resumo}
                  </p>
                </div>

                <button 
                  onClick={() => setAlvoSelecionado(alvo)}
                  className="self-start text-xs font-mono tracking-[0.2em] uppercase text-white/30 hover:text-white transition-colors"
                >
                  [ ACESSAR REGISTROS ]
                </button>
              </motion.div>
            ))
          ) : (
            <p className="text-white/20 font-mono tracking-widest uppercase mt-10 text-center col-span-full">
              ...
            </p>
          )}
        </div>
      </div>

      {/* MODAL DE DETALHES */}
<AnimatePresence>
  {alvoSelecionado && (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-99999 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
    >
      {/* Container com scroll independente */}
      <div className={`w-full max-w-4xl bg-black border-2 relative overflow-y-auto max-h-[90vh] no-scrollbar ${getBorderColor(alvoSelecionado.status).split(" ")[0]}`}>
        
        {/* Padding interno para não colar nas bordas */}
        <div className="p-8 md:p-12">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[100%_4px] pointer-events-none" />

            <button 
              onClick={() => setAlvoSelecionado(null)}
              className="absolute top-6 right-6 text-white/30 hover:text-white transition-colors flex items-center gap-2 font-mono tracking-widest uppercase z-10"
            >
              <X size={24} />
            </button>

            <div className="relative z-10 font-mono mt-4">
              <h2 className={`text-4xl md:text-5xl font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-white/5 ${getBorderColor(alvoSelecionado.status).split(" ")[1]}`}>
                {alvoSelecionado.nomeCivil}
              </h2>

              <div className="space-y-8 text-white/60 text-sm md:text-base leading-relaxed tracking-wider">
                <div>
                  <strong className="text-white/80 block mb-1">PECADO</strong>
                  <p className="text-white/90">{alvoSelecionado.pecado}</p>
                </div>
                
                <div>
                  <strong className="text-white/80 block mb-1">RESUMO</strong>
                  <p>{alvoSelecionado.resumo}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 p-6 bg-white/5 border border-white/10">
                  <div>
                    <strong className="text-white/80 block mb-2">ROTINA E PADRÕES</strong>
                    <p className="opacity-70">{alvoSelecionado.detalhes.rotina}</p>
                  </div>
                  <div>
                    <strong className="text-white/80 block mb-2">ANEXOS (FAMÍLIA)</strong>
                    <p className="opacity-70">{alvoSelecionado.detalhes.familiares}</p>
                  </div>
                  <div className="col-span-1 md:col-span-2 border-t border-white/5 pt-4 mt-2">
                    <strong className="text-white/80 block mb-2">VETOR DE ACESSO</strong>
                    <p className="opacity-90">{alvoSelecionado.detalhes.vulnerabilidade}</p>
                  </div>
                  <div className="col-span-1 md:col-span-2 border-t border-white/5 pt-4 mt-2">
                    <strong className="text-white/80 block mb-2">NOTA</strong>
                    <p className="opacity-90">{alvoSelecionado.detalhes.nota}</p>
                  </div>
                </div>

                {/* Botão de Anexo */}
                {alvoSelecionado.temAnexoTranscendencia && (
                  <button 
                    onClick={() => setShowAnexo(true)}
                    className="w-full mt-6 py-4 border border-rose-metal text-rose-metal font-mono tracking-[0.3em] uppercase hover:bg-rose-metal hover:text-black transition-all exaltacao-glow"
                  >
                    [ ACESSAR ARQUIVO]
                  </button>
                )}
              </div>
            </div>
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>

{/* OVERLAY DA IMAGEM DE TRANSCENDÊNCIA */}
<AnimatePresence>
  {mostrarAnexo && (
    <motion.div 
      initial={{ opacity: 0, scale: 1.5 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        // Efeito de instabilidade na luz
        filter: ["brightness(1) contrast(1)", "brightness(2) contrast(2)", "brightness(1) contrast(1)"] 
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-100000 bg-black flex items-center justify-center p-0 cursor-none"
      onClick={() => setShowAnexo(false)} // Fecha ao clicar na imagem
    >
      <img 
        src="/images/TExaltado.png" // Certifique-se que o nome e extensão estão corretos
        alt="Transcendência Exaltada" 
        className="w-full h-full object-contain md:p-10"
      />

      {/* Sombras de borda para não parecer uma imagem 'solta' */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,1)] pointer-events-none" />

      {/* Texto de aviso sutil que some */}
      <motion.p 
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 font-mono text-rose-metal text-xs tracking-[0.5em] uppercase"
      >
      </motion.p>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}