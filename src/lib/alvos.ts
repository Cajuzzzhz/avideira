export type StatusAlvo = "PURIFICADO" | "NOVO" | "ESPERANDO";

export interface Alvo {
  id: string;
  nomeCivil: string;
  pecado: string;
  status: StatusAlvo;
  atribuidoA: string; // <-- NOVO CAMPO: O Nome Verdadeiro do Purificador
  resumo: string;
  detalhes: {
    rotina: string;
    familiares: string;
    vulnerabilidade: string; 
  };
}

export const TODOS_ALVOS: Alvo[] = [
  // --- ALVOS DO ZELOTE (ELIAS) ---
  {
    id: "lucas",
    nomeCivil: "Lucas Valente",
    pecado: "Falso Profeta / Assédio",
    status: "PURIFICADO",
    atribuidoA: "ZELOTE", 
    resumo: "Pastor de jovens. Usa a palavra para devorar as próprias ovelhas.",
    detalhes: {
      rotina: "Grava lives diárias às 07h00. Fica sozinho no estúdio acústico a partir das 23h.",
      familiares: "Mora sozinho. Recebe a visita do produtor (Manoel) apenas pela manhã.",
      vulnerabilidade: "Chamado agendado para configuração do servidor de streaming. Porta acústica abafa qualquer grito."
    }
  },
  {
    id: "helena",
    nomeCivil: "Helena Bittencourt",
    pecado: "Corrupção / Falsa Justiça",
    status: "PURIFICADO",
    atribuidoA: "ZELOTE",
    resumo: "Juíza da vara da família. Destrói lares em troca de prata.",
    detalhes: {
      rotina: "Retorna do fórum às 19h. Bebe vinho no escritório particular diariamente.",
      familiares: "Viúva. Sem filhos em casa.",
      vulnerabilidade: "Acesso total concedido ao sistema de segurança do condomínio L'Excellence para manutenção das câmeras. Remédios de ansiedade ficam na gaveta da mesa."
    }
  },
  {
    id: "rodolfo",
    nomeCivil: "Rodolfo Santa-Clara Natalina",
    pecado: "Roubo / Ganância",
    status: "PURIFICADO",
    atribuidoA: "ZELOTE",
    resumo: "Contador. Rouba o dízimo dos inocentes para financiar o próprio império.",
    detalhes: {
      rotina: "Trabalha home office o dia inteiro. Fica no escritório dos fundos.",
      familiares: "Esposa (Prefeita) viaja muito. Duas filhas, a mais velha (Estella) chega do colégio às 14h.",
      vulnerabilidade: "Solicitação de Ordem de Serviço para manutenção de internet aceita. Tempo de janela seguro: entre 10h e 13h."
    }
  },
  {
    id: "alvo_futuro",
    nomeCivil: "Silvio Rangel", 
    pecado: "Mentira / Omissão",
    status: "NOVO",
    atribuidoA: "ZELOTE",
    resumo: "Apresentador de TV. Usa o medo para lucrar e cega a população.",
    detalhes: {
      rotina: "Apresenta o programa ao vivo das 17h às 19h. Sai da emissora às 20h.",
      familiares: "Casado, 3 filhos.",
      vulnerabilidade: "O sistema de ar-condicionado do camarim 4 precisa ser 'consertado'. O acesso aos dutos de ventilação garante isolamento sonoro."
    }
  },
];