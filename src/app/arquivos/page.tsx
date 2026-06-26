"use client";

import { useState } from "react";
import { VIDEOS_CULT } from "@/lib/arquivos";
import VideoCard from "@/components/VideoCard";
import { X } from "lucide-react"; 

export default function ArquivosPage() {
  const [videoAtivo, setVideoAtivo] = useState<string | null>(null);

  const videosDesbloqueados = VIDEOS_CULT.filter((v) => v.unlocked);

  return (
    <div className="h-screen w-full bg-transparent p-8 md:p-16 flex flex-col items-center select-none overflow-y-auto no-scrollbar relative z-10">
      
      <div className="w-full max-w-6xl flex flex-col gap-12 mt-10 pb-32">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {videosDesbloqueados.map((video) => (
            <VideoCard 
              key={video.id}
              titulo={video.titulo}
              palavraChave={video.palavraChave}
              onClick={() => setVideoAtivo(video.youtubeId)}
            />
          ))}
        </div>
      </div>

      {videoAtivo && (
        <div className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
          <button 
            onClick={() => setVideoAtivo(null)}
            className="absolute top-8 right-8 text-white/50 hover:text-[#8b0000] transition-colors flex items-center gap-2 font-mono tracking-widest uppercase"
          >
            <X size={32} />
          </button>

          <div className="w-full max-w-5xl aspect-video bg-black border border-white/10 shadow-[0_0_50px_rgba(139,0,0,0.2)]">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoAtivo}?autoplay=1&controls=0&modestbranding=1&rel=0`}
              title="Registro Oculto"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}