export type ProjectType = 'site' | 'app';
export type ProjectGoal = 'agendamento' | 'leads' | 'orcamento';

export interface ProjectBrief {
  type: ProjectType;
  niche: string;
  location: string;
  goal?: ProjectGoal;
  variation?: number;
  companyName?: string;
  leadStatus?: LeadStatus;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface ServiceOffer {
  name: string;
  description: string;
  price: string;
}

export interface MiniFaqItem {
  question: string;
  answer: string;
}

export interface WhatsappScriptCard {
  id: 'abordagem' | 'followup' | 'objecao';
  label: string;
  timing: string;
  message: string;
}

export interface GeneratedBlueprint {
  title: string;
  typeLabel: string;
  goalLabel: string;
  estimatedOpportunities: number;
  withoutSiteCount: number;
  outdatedSiteCount: number;
  estimatedTicket: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  deliverables: string[];
  services: ServiceOffer[];
  faq: MiniFaqItem[];
  prompt: string;
  outreachMessage: string;
  whatsappScripts: WhatsappScriptCard[];
}

export type LeadStatus = 'Sem site' | 'Site antigo';

export interface SimulatedLead {
  id: string;
  name: string;
  district: string;
  city: string;
  status: LeadStatus;
  rating: string;
  reviewsCount: number;
}

export const PROJECT_GOALS: { id: ProjectGoal; label: string; action: string }[] = [
  { id: 'agendamento', label: 'Agendamento', action: 'Agendar horário' },
  { id: 'leads', label: 'Captação de leads', action: 'Quero saber mais' },
  { id: 'orcamento', label: 'Orçamento', action: 'Pedir orçamento' },
];

export const POPULAR_NICHES = [
  'Clínica',
  'Barbearia',
  'Imobiliária',
  'Estética',
  'Advocacia',
  'Restaurante',
] as const;

export const SUGGESTED_LOCATIONS = [
  'Londrina, PR',
  'São Paulo, SP',
  'Curitiba, PR',
  'Belo Horizonte, MG',
] as const;

export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function extractCityName(location: string): string {
  const cleaned = normalizeText(location);
  if (!cleaned) return 'sua cidade';
  return cleaned.split(',')[0].trim() || cleaned;
}

export function validateNiche(niche: string): ValidationResult {
  const cleaned = normalizeText(niche);
  if (cleaned.length < 3) {
    return {
      valid: false,
      error: 'Informe um nicho com pelo menos 3 caracteres.',
    };
  }
  return { valid: true };
}

export function validateLocation(location: string): ValidationResult {
  const cleaned = normalizeText(location);
  if (cleaned.length < 3) {
    return {
      valid: false,
      error: 'Informe a cidade ou bairro para a busca local.',
    };
  }
  return { valid: true };
}

function deterministicHash(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

interface NicheCatalogEntry {
  ticket: string;
  services: ServiceOffer[];
  faq: MiniFaqItem[];
}

const NICHE_CATALOG: Record<string, NicheCatalogEntry> = {
  barbearia: {
    ticket: 'R$ 900 – R$ 1.800',
    services: [
      {
        name: 'Corte & Estilo',
        description: 'Atendimento pontual com visagismo e acabamento premium.',
        price: 'R$ 65',
      },
      {
        name: 'Barba Completa',
        description: 'Toalha quente, navalha e hidratação pós-barba.',
        price: 'R$ 50',
      },
      {
        name: 'Combo Mensal',
        description: 'Cortes ilimitados + prioridade de agenda no WhatsApp.',
        price: 'R$ 159/mês',
      },
    ],
    faq: [
      {
        question: 'Preciso agendar antes?',
        answer: 'Sim, pelo WhatsApp você escolhe horário e barbeiro em menos de 1 minuto.',
      },
      {
        question: 'Aceitam Pix e cartão?',
        answer: 'Aceitamos Pix, débito, crédito e planos mensais recorrentes.',
      },
    ],
  },
  clínica: {
    ticket: 'R$ 1.500 – R$ 3.200',
    services: [
      {
        name: 'Avaliação Inicial',
        description: 'Diagnóstico completo com plano de tratamento transparente.',
        price: 'Sob consulta',
      },
      {
        name: 'Atendimento Especializado',
        description: 'Protocolos modernos com equipe credenciada e horários flexíveis.',
        price: 'A partir de R$ 220',
      },
      {
        name: 'Retorno & Acompanhamento',
        description: 'Lembretes automáticos e suporte direto pelo WhatsApp.',
        price: 'Incluso',
      },
    ],
    faq: [
      {
        question: 'Como funciona o agendamento?',
        answer: 'Basta clicar no botão de WhatsApp e confirmar o melhor período.',
      },
      {
        question: 'Atendem convênios ou particular?',
        answer: 'Atendemos particular com recibo para reembolso e horários prioritários.',
      },
    ],
  },
  estética: {
    ticket: 'R$ 1.200 – R$ 2.500',
    services: [
      {
        name: 'Limpeza & Revitalização',
        description: 'Protocolo facial suave para pele luminosa já na primeira sessão.',
        price: 'R$ 180',
      },
      {
        name: 'Harmonização & Cuidados',
        description: 'Avaliação individualizada respeitando traços naturais.',
        price: 'Sob avaliação',
      },
      {
        name: 'Pacote Trimestral',
        description: 'Sessões combinadas com economia e agenda reservada.',
        price: 'R$ 490/mês',
      },
    ],
    faq: [
      {
        question: 'A avaliação tem custo?',
        answer: 'Oferecemos diagnóstico inicial pelo WhatsApp e agendamento rápido.',
      },
      {
        question: 'Qual o tempo médio de sessão?',
        answer: 'Entre 45 e 60 minutos em ambiente reservado.',
      },
    ],
  },
  imobiliária: {
    ticket: 'R$ 1.800 – R$ 3.800',
    services: [
      {
        name: 'Compra & Venda',
        description: 'Curadoria de imóveis prontos e lançamentos com visita guiada.',
        price: 'Sem taxa inicial',
      },
      {
        name: 'Locação Segura',
        description: 'Análise digital rápida e contrato 100% online.',
        price: 'Agilidade 24h',
      },
      {
        name: 'Avaliação do Imóvel',
        description: 'Estudo comparativo real de preço por bairro na região.',
        price: 'Gratuita',
      },
    ],
    faq: [
      {
        question: 'Posso agendar visita pelo celular?',
        answer: 'Sim, escolha o bairro e confirmamos o corretor na mesma hora.',
      },
      {
        question: 'Trabalham com financiamento?',
        answer: 'Acompanhamos simulação e aprovação em todos os bancos.',
      },
    ],
  },
  advocacia: {
    ticket: 'R$ 1.800 – R$ 3.500',
    services: [
      {
        name: 'Consulta Jurídica',
        description: 'Análise estratégica do caso com parecer claro e objetivo.',
        price: 'Agendamento',
      },
      {
        name: 'Assessoria Empresarial',
        description: 'Contratos, compliance e prevenção de passivos.',
        price: 'Plano mensal',
      },
      {
        name: 'Atuação Contenciosa',
        description: 'Acompanhamento completo com atualizações diretas.',
        price: 'Sob proposta',
      },
    ],
    faq: [
      {
        question: 'O primeiro atendimento pode ser online?',
        answer: 'Sim, realizamos reuniões por vídeo ou presencialmente na região.',
      },
      {
        question: 'Como acompanho o andamento?',
        answer: 'Você recebe resumos claros sempre que houver movimentação.',
      },
    ],
  },
  restaurante: {
    ticket: 'R$ 950 – R$ 1.900',
    services: [
      {
        name: 'Cardápio da Casa',
        description: 'Pratos executivos e autorais com ingredientes frescos.',
        price: 'A partir de R$ 42',
      },
      {
        name: 'Reservas & Eventos',
        description: 'Mesas para grupos, aniversários e jantares corporativos.',
        price: 'Reserva direta',
      },
      {
        name: 'Delivery Rápido',
        description: 'Pedido sem comissão direto no WhatsApp da cozinha.',
        price: 'Taxa local',
      },
    ],
    faq: [
      {
        question: 'Qual o horário de funcionamento?',
        answer: 'Terça a domingo, almoço e jantar com reserva garantida.',
      },
      {
        question: 'Têm opções vegetarianas?',
        answer: 'Sim, nosso cardápio inclui pratos leves e sob encomenda.',
      },
    ],
  },
};

const GOAL_LABEL_MAP: Record<ProjectGoal, { label: string; cta: string; focus: string }> = {
  agendamento: {
    label: 'Agendamento',
    cta: 'Agendar pelo WhatsApp',
    focus: 'encher a agenda com marcações rápidas pelo celular',
  },
  leads: {
    label: 'Captação de leads',
    cta: 'Receber atendimento agora',
    focus: 'transformar visitantes locais em contatos qualificados no WhatsApp',
  },
  orcamento: {
    label: 'Orçamento',
    cta: 'Pedir orçamento rápido',
    focus: 'gerar pedidos de orçamento prontos para fechamento',
  },
};

function getCatalogForNiche(niche: string): NicheCatalogEntry {
  const normalized = niche
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const matchKey = Object.keys(NICHE_CATALOG).find((key) => {
    const cleanKey = key.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return normalized.includes(cleanKey);
  });

  if (matchKey) return NICHE_CATALOG[matchKey];

  return {
    ticket: 'R$ 1.200 – R$ 2.600',
    services: [
      {
        name: 'Plano Essencial',
        description: `Atendimento principal para clientes de ${niche}.`,
        price: 'Sob consulta',
      },
      {
        name: 'Plano Completo',
        description: 'Mais procurado na região com resposta prioritária.',
        price: 'A partir de R$ 190',
      },
      {
        name: 'Atendimento VIP',
        description: 'Acompanhamento dedicado e agenda exclusiva.',
        price: 'Sob proposta',
      },
    ],
    faq: [
      {
        question: 'Como faço para contratar?',
        answer: 'Fale direto no WhatsApp e respondemos em poucos minutos.',
      },
      {
        question: 'Atendem toda a cidade?',
        answer: 'Sim, atendemos com agilidade e horário marcado na região.',
      },
    ],
  };
}

export function buildWhatsappScripts(params: {
  companyName: string;
  niche: string;
  location: string;
  type: ProjectType;
  goal: ProjectGoal;
  leadStatus?: LeadStatus;
  variation?: number;
}): WhatsappScriptCard[] {
  const {
    companyName,
    niche,
    location,
    type,
    goal,
    leadStatus = 'Sem site',
    variation = 0,
  } = params;

  const cityOnly = extractCityName(location);
  const formatWord =
    type === 'site' ? 'um site direto para celular' : 'um aplicativo de agendamento';
  const goalInfo = GOAL_LABEL_MAP[goal];
  const statusHook =
    leadStatus === 'Sem site'
      ? `vi que vocês ainda não têm um site ativo para aparecer melhor em ${cityOnly}`
      : `vi que o site atual de vocês poderia converter muito mais direto no celular em ${cityOnly}`;

  const openers = [
    `Olá, equipe da ${companyName}! Tudo bem?\n\nEncontrei vocês buscando por ${niche} em ${cityOnly} e ${statusHook}.\n\nMontei uma prévia de ${formatWord} focada em ${goalInfo.focus}. Posso te mandar o link sem compromisso?`,
    `Oi, pessoal da ${companyName}! Tudo certo?\n\nTrabalho ajudando operações de ${niche} em ${cityOnly} a captar mais clientes pelo WhatsApp. Notei que vocês estão ${leadStatus.toLowerCase()} e já deixei uma ideia pronta para o perfil de vocês.\n\nQuer dar uma olhada rápida na prévia?`,
  ];

  const followups = [
    `Oi, passando só para confirmar se conseguiram ver a mensagem acima 😊\n\nA prévia da ${companyName} ainda está salva aqui. Se fizer sentido receber clientes mais qualificados de ${cityOnly}, me avisa que envio o link agora.`,
    `Tudo bem? Sei que a rotina em ${niche} é corrida!\n\nDeixei o rascunho de ${companyName} separado para você comparar em 30 segundos. Quer que eu mande por aqui mesmo?`,
  ];

  const objections = [
    `Total sentido avaliar o investimento! Justamente por isso estruturamos um modelo enxuto: um único cliente novo vindo do site em ${cityOnly} costuma pagar o projeto inteiro.\n\nPodemos começar com a versão essencial focada em ${goalInfo.label.toLowerCase()} e evoluir conforme entrar resultado.`,
    `Entendo perfeitamente. O objetivo não é gerar custo fixo alto, e sim parar de perder quem pesquisa por ${niche} em ${cityOnly} e não encontra vocês.\n\nA entrega já sai pronta para rodar sem mensalidade pesada. Quer ver o comparativo simples?`,
  ];

  const idx = variation % 2;

  return [
    {
      id: 'abordagem',
      label: '1ª abordagem',
      timing: leadStatus === 'Sem site' ? 'Ideal para quem não tem site' : 'Ideal para site antigo',
      message: openers[idx],
    },
    {
      id: 'followup',
      label: 'Follow-up',
      timing: 'Enviar após 48h sem resposta',
      message: followups[idx],
    },
    {
      id: 'objecao',
      label: 'Objeção de preço',
      timing: 'Quando perguntarem valor / acharem caro',
      message: objections[idx],
    },
  ];
}

export function buildProjectBlueprint(brief: ProjectBrief): GeneratedBlueprint {
  const niche = normalizeText(brief.niche);
  const location = normalizeText(brief.location);
  const nicheCheck = validateNiche(niche);
  const locationCheck = validateLocation(location);

  if (!nicheCheck.valid) {
    throw new Error(nicheCheck.error);
  }
  if (!locationCheck.valid) {
    throw new Error(locationCheck.error);
  }

  const goal: ProjectGoal = brief.goal ?? 'agendamento';
  const variation = brief.variation ?? 0;
  const cityOnly = extractCityName(location);
  const goalInfo = GOAL_LABEL_MAP[goal];
  const catalog = getCatalogForNiche(niche);
  const companyName = brief.companyName ?? `${niche} Prime`;

  const seed = deterministicHash(
    `${brief.type}:${goal}:${niche.toLowerCase()}:${location.toLowerCase()}`
  );
  const estimatedOpportunities = 18 + (seed % 29);
  const withoutSiteCount = Math.round(estimatedOpportunities * 0.58);
  const outdatedSiteCount = estimatedOpportunities - withoutSiteCount;

  const isSite = brief.type === 'site';
  const typeLabel = isSite ? 'Site de conversão' : 'App web interativo';

  const siteHeadlines = [
    `${niche} de referência em ${cityOnly}.`,
    `Mais agilidade em ${niche} para quem está em ${cityOnly}.`,
    `Atendimento ${niche.toLowerCase()} sem espera em ${cityOnly}.`,
  ];
  const appHeadlines = [
    `Agendamento rápido para ${niche} em ${cityOnly}.`,
    `Seu app exclusivo de ${niche} no celular.`,
    `Reserve e acompanhe seu atendimento em segundos.`,
  ];

  const headlinePool = isSite ? siteHeadlines : appHeadlines;
  const headline = headlinePool[variation % headlinePool.length];

  const subheadline = isSite
    ? `Atendimento direto, foco em ${goalInfo.label.toLowerCase()} e presença digital otimizada para buscas em ${cityOnly}.`
    : `Fluxo intuitivo em poucos toques para ${goalInfo.focus}, com confirmação automática no WhatsApp.`;

  const deliverables = isSite
    ? [
        `Página principal orientada a ${goalInfo.label.toLowerCase()} com CTA direto para WhatsApp`,
        `Bloco de serviços, preços e prova social localizada em ${cityOnly}`,
        `FAQ curto para quebra de objeções e SEO local otimizado`,
      ]
    : [
        `Fluxo principal de ${goalInfo.label.toLowerCase()} em etapas no celular`,
        `Painel simplificado de acompanhamento e histórico para o cliente`,
        `Notificações e confirmação imediata via WhatsApp`,
      ];

  const prompt = isSite
    ? [
        `Atue como diretor de arte e engenheiro front-end sênior.`,
        `Crie um site institucional de alta conversão para a empresa "${companyName}", do nicho "${niche}" em "${location}".`,
        ``,
        `Objetivo principal: ${goalInfo.label} (${goalInfo.focus}).`,
        `Variação criativa: #${variation + 1}`,
        ``,
        `Variáveis do projeto:`,
        `- Nicho: ${niche}`,
        `- Cidade: ${location}`,
        `- Objetivo: ${goalInfo.label}`,
        `- CTA principal: "${goalInfo.cta}"`,
        ``,
        `Estrutura obrigatória:`,
        `1. Hero minimalista com headline "${headline}" e botão "${goalInfo.cta}".`,
        `2. Prova social com nota média local, quantidade de avaliações e depoimento curto.`,
        `3. Seção de serviços/preços com 3 opções claras (${catalog.services.map((s) => `${s.name} ${s.price}`).join(', ')}).`,
        `4. FAQ curto com 2–3 dúvidas reais de clientes de ${niche} em ${cityOnly}.`,
        `5. CTA final para WhatsApp e rodapé enxuto com endereço/horário em ${location}.`,
        ``,
        `Direção visual: design dark ou neutro limpo, tipografia expressiva, bastante respiro, navegação móvel fluida e carregamento imediato.`,
      ].join('\n')
    : [
        `Atue como designer de produto e engenheiro full-stack sênior.`,
        `Crie um aplicativo web responsivo para a empresa "${companyName}", do nicho "${niche}" em "${location}".`,
        ``,
        `Objetivo principal: ${goalInfo.label} (${goalInfo.focus}).`,
        `Variação criativa: #${variation + 1}`,
        ``,
        `Variáveis do projeto:`,
        `- Nicho: ${niche}`,
        `- Cidade: ${location}`,
        `- Objetivo: ${goalInfo.label}`,
        `- CTA principal: "${goalInfo.cta}"`,
        ``,
        `Funcionalidades obrigatórias:`,
        `1. Tela inicial com resumo rápido de ${niche} e atalho para "${goalInfo.cta}".`,
        `2. Fluxo guiado de ${goalInfo.label.toLowerCase()} em 3 passos com seleção de serviço (${catalog.services.map((s) => s.name).join(', ')}).`,
        `3. Área de histórico e confirmação imediata com integração para WhatsApp.`,
        `4. Visão administrativa limpa para gerenciar solicitações da unidade em ${location}.`,
        ``,
        `Direção visual: interface de alto contraste, micro-interações sutis e foco em usabilidade móvel.`,
      ].join('\n');

  const whatsappScripts = buildWhatsappScripts({
    companyName,
    niche,
    location,
    type: brief.type,
    goal,
    leadStatus: brief.leadStatus ?? 'Sem site',
    variation,
  });

  const formatWord = isSite ? 'um novo site' : 'um aplicativo de agendamento';
  const outreachMessage = [
    `Olá, tudo bem? Encontrei a empresa de vocês pesquisando por ${niche} em ${location}.`,
    ``,
    `Notei que há uma oportunidade simples de captar mais contatos direto pelo WhatsApp com ${formatWord} mais rápido e moderno no celular.`,
    ``,
    `Montei uma prévia personalizada para mostrar como ficaria. Posso enviar o link sem compromisso?`,
  ].join('\n');

  return {
    title: `${niche} · ${location}`,
    typeLabel,
    goalLabel: goalInfo.label,
    estimatedOpportunities,
    withoutSiteCount,
    outdatedSiteCount,
    estimatedTicket: catalog.ticket,
    headline,
    subheadline,
    ctaLabel: goalInfo.cta,
    deliverables,
    services: catalog.services,
    faq: catalog.faq,
    prompt,
    outreachMessage,
    whatsappScripts,
  };
}

const LEAD_PREFIXES: Record<string, string[]> = {
  clínica: ['Clínica Vida', 'Instituto Prime', 'Espaço Saúde'],
  clinica: ['Clínica Vida', 'Instituto Prime', 'Espaço Saúde'],
  barbearia: ['Barbearia Navalha', 'Dom Barbeiro', 'Studio Corte'],
  imobiliária: ['Belo Imóveis', 'Vértice Imóveis', 'Aliança Imóveis'],
  imobiliaria: ['Belo Imóveis', 'Vértice Imóveis', 'Aliança Imóveis'],
  estética: ['Studio Aura', 'Belle Estética', 'Clínica Lumière'],
  estetica: ['Studio Aura', 'Belle Estética', 'Clínica Lumière'],
  advocacia: ['Mendes & Associados', 'Nóbrega Advocacia', 'Alves Jurídico'],
  restaurante: ['Mesa Boa', 'Bistrô Central', 'Casa do Sabor'],
};

const DISTRICTS = ['Centro', 'Zona Sul', 'Jardim Gleba', 'Batel', 'Vila Nova'];

export function getSimulatedLeads(niche: string, location: string): SimulatedLead[] {
  const cleanNiche = normalizeText(niche) || 'Empresa';
  const cleanLocation = normalizeText(location) || 'sua cidade';
  const cityName = extractCityName(cleanLocation);
  const key = cleanNiche.toLowerCase();
  const baseSeed = deterministicHash(`${key}:${cleanLocation.toLowerCase()}`);

  const names = LEAD_PREFIXES[key] ?? [
    `${cleanNiche} Prime`,
    `${cleanNiche} ${cityName}`,
    `Espaço ${cleanNiche}`,
  ];

  return names.map((name, idx) => {
    const itemSeed = deterministicHash(`${baseSeed}:${idx}`);
    const status: LeadStatus = (baseSeed + idx) % 2 === 0 ? 'Sem site' : 'Site antigo';
    const district = DISTRICTS[(baseSeed + idx) % DISTRICTS.length];
    const ratingValue = (4.6 + (itemSeed % 4) * 0.1).toFixed(1).replace('.', ',');
    const reviewsCount = 34 + (itemSeed % 140);

    return {
      id: `lead-${idx + 1}`,
      name,
      district: `${district} · ${cityName}`,
      city: cleanLocation,
      status,
      rating: ratingValue,
      reviewsCount,
    };
  });
}
