"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TODOS_ALVOS, Alvo } from "@/lib/alvos";
import { X, Terminal } from "lucide-react";

export default function PurificadorDashboard({ params }: { params: Promise<{ purificador: string }> }) {
  const [alvoSelecionado, setAlvoSelecionado] = useState<Alvo | null>(null);

  // Desempacota a URL (ex: se a URL for /jardim/zelote, o nome da variável fica "zelote")
  const resolvedParams = use(params);
  const nomePurificador = resolvedParams.purificador.toUpperCase();

  // FILTRO MÁGICO: Pega apenas os alvos que pertencem a quem logou!
  const alvosDoPurificador = TODOS_ALVOS.filter((alvo) => alvo.atribuidoA === nomePurificador);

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
      
      <div className="w-full max-w-6xl flex flex-col gap-10 mt-10 pb-32">
        <div className="border-b border-white/10 pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-xl md:text-2xl font-mono text-white/50 tracking-[0.3em] uppercase mb-2">
              Painel de Operações
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[0.2em] uppercase text-white/90 text-chromatic">
              BEM-VINDO, O {nomePurificador}.
            </h2>
          </div>
          <Terminal className="text-white/20 w-12 h-12" />
        </div>

        {/* GRID DE ALVOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {alvosDoPurificador.length > 0 ? (
            alvosDoPurificador.map((alvo) => (
              <motion.div 
                key={alvo.id}
                whileHover={{ scale: 1.02 }}
                className={`bg-black/80 border-2 p-6 flex flex-col justify-between h-56 transition-colors duration-300 ${getBorderColor(alvo.status).split(" ")[0]}`}
                style={{ boxShadow: `inset 0 0 20px ${getBorderColor(alvo.status).includes("8b0000") ? "rgba(139,0,0,0.1)" : getBorderColor(alvo.status).includes("8a2be2") ? "rgba(138,43,226,0.1)" : "rgba(224,17,95,0.1)"}` }}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-mono uppercase tracking-widest text-white/90">
                      {alvo.nomeCivil}
                    </h3>
                    <span className={`text-xs font-mono tracking-widest px-2 py-1 border ${getBorderColor(alvo.status)}`}>
                      {alvo.status}
                    </span>
                  </div>
                  <p className="text-white/50 font-mono text-sm leading-relaxed line-clamp-2">
                    {alvo.resumo}
                  </p>
                </div>

                <button 
                  onClick={() => setAlvoSelecionado(alvo)}
                  className="self-end mt-4 text-xs font-mono tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors"
                >
                  [ DETALHES DO ALVO ]
                </button>
              </motion.div>
            ))
          ) : (
            // Caso um purificador não tenha missões no momento
            <p className="text-white/30 font-mono tracking-widest uppercase mt-10">
              NENHUM ALVO ATRIBUÍDO NO MOMENTO. AGUARDE A VONTADE DE DEUS.
            </p>
          )}
        </div>
      </div>

      {/* MODAL DE DETALHES (Permanece igual) */}
      <AnimatePresence>
        {alvoSelecionado && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            <div className={`w-full max-w-4xl bg-black border-2 p-8 md:p-12 relative overflow-hidden ${getBorderColor(alvoSelecionado.status).split(" ")[0]}`}>
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_4px] pointer-events-none" />

              <button 
                onClick={() => setAlvoSelecionado(null)}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors flex items-center gap-2 font-mono tracking-widest uppercase z-10"
              >
                <X size={24} />
                <span>FECHAR</span>
              </button>

              <div className="relative z-10 font-mono">
                <span className={`text-sm tracking-widest uppercase mb-2 block ${getBorderColor(alvoSelecionado.status).split(" ")[1]}`}>
                  Status: {alvoSelecionado.status}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-[0.2em] text-white/90 mb-8 border-b border-white/10 pb-4">
                  {alvoSelecionado.nomeCivil}
                </h2>

                <div className="space-y-6 text-white/70 text-sm md:text-base leading-relaxed tracking-wider">
                  <div>
                    <strong className="text-white opacity-90 block mb-1">» O PECADO:</strong>
                    <p className="text-[#8b0000]">{alvoSelecionado.pecado}</p>
                  </div>
                  <div>
                    <strong className="text-white opacity-90 block mb-1">» RESUMO:</strong>
                    <p>{alvoSelecionado.resumo}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 p-6 bg-white/5 border border-white/10">
                    <div>
                      <strong className="text-white opacity-90 block mb-2">» ROTINA E PADRÕES:</strong>
                      <p className="opacity-80">{alvoSelecionado.detalhes.rotina}</p>
                    </div>
                    <div>
                      <strong className="text-white opacity-90 block mb-2">» CÍRCULO FAMILIAR:</strong>
                      <p className="opacity-80">{alvoSelecionado.detalhes.familiares}</p>
                    </div>
                    <div className="col-span-1 md:col-span-2 border-t border-white/10 pt-4 mt-2">
                      <strong className="text-[#8a2be2] block mb-2">» VETOR DE ACESSO (VULNERABILIDADE):</strong>
                      <p className="opacity-90">{alvoSelecionado.detalhes.vulnerabilidade}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}