export type ArquivoVideo = {
  id: string;
  titulo: string;
  palavraChave: string;
  youtubeId: string; 
  unlocked: boolean; 
};

export const VIDEOS_CULT: ArquivoVideo[] = [
      {
    id: "rodolfo",
    titulo: "Rodolfo.mp4",
    palavraChave: "JUDAS",
    youtubeId: "Q_tMNXDAMEE",
    unlocked: true, 
  },
    {
    id: "lucas",
    titulo: "Lucas.mp4",
    palavraChave: "LOBO",
    youtubeId: "bqOOHO6Zvuk",
    unlocked: true,
  },
  {
    id: "helena",
    titulo: "Helena.mp4",
    palavraChave: "ABOMINAVEL",
    youtubeId: "9prUUCW2574",
    unlocked: true,
  },
  
  {
    id: "proximo_alvo",
    titulo: "Vazio.mp4",
    palavraChave: "???",
    youtubeId: "",
    unlocked: false, 
  }
];