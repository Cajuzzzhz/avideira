export type NameAction = {
  route: string;
  type: 'PURIFICADOR' | 'OVELHA' | 'PECADOR';
};

// Aqui você adiciona os nomes conforme a lore avança
export const VERDADEIROS_NOMES: Record<string, NameAction> = {
  "ELIAS": { route: "/jardim/elias", type: "PURIFICADOR" },
  "RODOLFO": { route: "/arquivo/rodolfo", type: "PECADOR" },
  "HELENA": { route: "/arquivo/helena", type: "PECADOR" },
  "LUCAS": { route: "/arquivo/lucas", type: "PECADOR" },
  // Exemplo de um futuro jogador que se converteu
  "ESTELLA": { route: "/comunidade/estella", type: "OVELHA" },
};