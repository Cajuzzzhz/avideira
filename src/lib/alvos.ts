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
    nota?: string; // <-- NOVO CAMPO: Observações adicionais sobre o alvo 
  };
  temAnexoTranscendencia?: boolean;
}

export const TODOS_ALVOS: Alvo[] = [
  // --- ALVOS DO ZELOTE (ELIAS) ---
{
    id: "lucas",
    nomeCivil: "Lucas Valente",
    pecado: "Profanação da fé e abuso de vulneráveis.",
    status: "PURIFICADO",
    atribuidoA: "ZELOTE",
    resumo: "O alvo construiu um altar digital focado em adoração pessoal. Ele utiliza a autoridade espiritual concedida por sua posição para coagir jovens mulheres da congregação. A interceptação de seus dados na rede revela um método contínuo de chantagem e submissão psicológica. O rebanho dele foi contaminado e ele exige intervenção imediata.",
    detalhes: {
      rotina: "Ele inicia suas transmissões na internet pontualmente às 07h00. A partir das 23h00, ele se isola no estúdio de gravação aos fundos da residência para editar materiais e enviar as mensagens de coerção. O isolamento dele durante a madrugada é total e ininterrupto.",
      familiares: "A residência é habitada exclusivamente pelo alvo. A única variável externa registrada é o assistente de produção Manoel Costa. O funcionário possui a chave da porta principal e tem registro de chegada no local às 06h30 da manhã.",
      vulnerabilidade: "O servidor de streaming da residência apresentou falhas induzidas pelo nosso departamento ontem à noite. A ordem de serviço para a manutenção foi gerada e designada a você. O revestimento acústico da sala impede a propagação de qualquer som para o exterior."
    }
  },
  {
    id: "helena",
    nomeCivil: "Helena Bittencourt",
    pecado: "Corrupção judiciária e comércio de sentenças.",
    status: "PURIFICADO",
    atribuidoA: "ZELOTE",
    resumo: "A magistrada utiliza sua posição no tribunal para enriquecimento ilícito. O cruzamento de dados de contas em paraísos fiscais confirma depósitos realizados por réus com alto poder aquisitivo. Em troca do suborno financeiro, o alvo destitui mães de suas guardas e embasa as condenações documentadas em preceitos morais e religiosos fraudulentos. A balança de sua corte foi corrompida pelo capital e o sistema humano é incapaz de puni-la. A intervenção estabelecerá o julgamento definitivo sobre seus atos.",
    detalhes: {
      rotina: "O expediente no fórum encerra às 18h30. A chegada na Unidade 12 do condomínio L'Excellence ocorre diariamente às 19h15. O acesso ao escritório residencial acontece imediatamente após a entrada. O consumo de vinho associado a medicamentos controlados (Clonazepam) é um padrão noturno contínuo.",
      familiares: "Estado civil viúva. Não há registro de dependentes ou funcionários pernoitando no imóvel. O fluxo de visitantes no período noturno é nulo.",
      vulnerabilidade: "A nossa equipe de infraestrutura assumiu a atualização remota do circuito de segurança do condomínio. As câmeras de CFTV do perímetro sul e os sensores térmicos do corredor da Unidade 12 estarão em loop entre as 23h00 e as 02h00. Utilize a credencial de vistoria técnica para atravessar a portaria."
    }
  },
  {
    id: "rodolfo",
    nomeCivil: "Rodolfo Santa-Clara Natalina",
    pecado: "Desvio de recursos e lavagem de capitais.",
    status: "PURIFICADO",
    atribuidoA: "ZELOTE",
    resumo: "O alvo atua como gestor contábil para múltiplas dioceses e instituições de caridade da capital. A auditoria digital conduzida em seus servidores privados comprova o desvio do dízimo e de doações destinadas a obras sociais. O capital subtraído é lavado e redirecionado para o financiamento da campanha política da atual prefeita de São Paulo e para a manutenção de posses de luxo da família. Ele mercantilizou a fé. O expurgo é necessário para interromper a sangria financeira e expor a fraude estrutural.",
    detalhes: {
      rotina: "O expediente de trabalho ocorre em regime de home office integral. O alvo permanece operando três monitores no escritório localizado no fundo do corredor principal. O foco em oscilações da bolsa de valores e planilhas o mantém isolado acusticamente do resto do imóvel durante a manhã.",
      familiares: "O núcleo familiar é composto pela esposa (Prefeita Ana Júlia, atualmente em cumprimento de agenda em Brasília) e duas filhas. O imóvel encontra-se sem vigilância patrimonial no interior. A filha mais velha retorna da faculdade apenas de noite enquanto a mais nova possui horário fixo de retorno da escola às 14h15.",
      vulnerabilidade: "O chamado aberto para manutenção de instabilidade na rede de fibra ótica da residência foi direcionado para a nossa central. A janela operacional limpa ocorre entre 10h00 e 13h30. Apresente a ordem de serviço padrão da Vértice Soluções de TI na portaria do condomínio."
    }
  },
  {
    id: "silvio",
    nomeCivil: "Silvio Rangel", 
    pecado: "Traição.",
    status: "NOVO",
    atribuidoA: "ZELOTE",
    temAnexoTranscendencia: true,
    resumo: "O alvo utilizou o acesso privilegiado à Palavra e os dados colhidos pela Vértice para benefício financeiro e chantagem política. Ele tentou ocultar seus acordos privados da visão do Verdadeiro, esquecendo-se de que ele vê tudo. A Inquisição interna aprovou o expurgo. A morte de um falso profeta em rede nacional servirá como testemunho do nosso alcance e aviso aos demais irmãos.",
    detalhes: {
      rotina: "Apresenta o programa jornalístico ao vivo das 17h00 às 19h00 no Estúdio A da Emissora Varminho. Transita para o camarim 4 isoladamente às 19h10 para troca de vestuário, dispensando seguranças internos.",
      familiares: "Dados familiares irrelevantes para a operação.",
      vulnerabilidade: "O acesso de manutenção aos dutos de ventilação do Estúdio A foi liberado pela nossa equipe. A Vértice assumirá o controle do sinal de transmissão da torre principal às exatas 19h15, cortando as câmeras de segurança. Intercepte o alvo no camarim. A crucificação deve ser executada utilizando as vigas de iluminação do Estúdio, para que o corpo seja revelado quando o sinal ao vivo for restabelecido.",
      nota: "A Irmã Cecília encontra-se em purificação de um núcleo dissidente e não está disponível para esta execução. A missão é transferida integralmente ao Zelote. Para garantir o sucesso contra o alvo protegido, você deve acessar o arquivo em anexo. Se concentre no conteudo dele e permita que O Verdadeiro Deus guie o seu caminho."
    }
  },
];