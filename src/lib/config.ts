export interface PlanConfig {
  id: 'mensal' | 'anual';
  name: string;
  badge?: string;
  monthlyEquivalent: number;
  billingTotal: number;
  billingIntervalLabel: string;
  description: string;
  features: string[];
  ctaLabel: string;
  checkoutUrl: string;
}

/**
 * Substitua pelos seus links reais de checkout da Cakto e pelo número do WhatsApp.
 */
export const CAKTO_CHECKOUT_URLS = {
  mensal: 'https://pay.cakto.com.br/nexo-ia-mensal',
  anual: 'https://pay.cakto.com.br/nexo-ia-anual',
} as const;

export const WHATSAPP_SUPPORT_URL =
  'https://wa.me/5511999999999?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20a%20Nexo%20IA.';

export const PLANS: PlanConfig[] = [
  {
    id: 'mensal',
    name: 'Mensal',
    monthlyEquivalent: 37,
    billingTotal: 37,
    billingIntervalLabel: '/mês',
    description: 'Acesso completo. Sem fidelidade.',
    features: [
      'Prospecção local ilimitada',
      'Gerador de prompts para sites e apps',
      'Atualizações contínuas incluídas',
    ],
    ctaLabel: 'Assinar mensal',
    checkoutUrl: CAKTO_CHECKOUT_URLS.mensal,
  },
  {
    id: 'anual',
    name: 'Anual',
    badge: 'Economize R$ 147/ano (-33%)',
    monthlyEquivalent: 24.75,
    billingTotal: 297,
    billingIntervalLabel: '/ano',
    description: 'Equivalente a R$ 24,75/mês (antes R$ 444/ano).',
    features: [
      'Tudo do plano mensal sem limites',
      'Economia real de R$ 147,00 por ano (33%)',
      'Acesso prioritário a novos fluxos',
    ],
    ctaLabel: 'Assinar anual',
    checkoutUrl: CAKTO_CHECKOUT_URLS.anual,
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rafael',
    name: 'Rafael Mendes',
    role: 'Agência local · Campinas',
    avatar: '/src/assets/images/avatar_rafael_mendes_1797981013217.jpg',
    quote:
      'Fechei 4 sites na primeira semana prospectando clínicas da minha região. Cortei o tempo de proposta pela metade.',
  },
  {
    id: 'camila',
    name: 'Camila Rocha',
    role: 'Designer freelancer · BH',
    avatar: '/src/assets/images/avatar_camila_rocha_1797981011015.jpg',
    quote:
      'Antes eu travava no briefing e no código. Agora gero a estrutura certa em minutos e foco só na apresentação.',
  },
  {
    id: 'lucas',
    name: 'Lucas Ferreira',
    role: 'Consultor digital · Curitiba',
    avatar: '/src/assets/images/avatar_lucas_ferreira_1797981012170.jpg',
    quote:
      'O plano anual se pagou no primeiro cliente. A entrega sai limpa e pronta para aprovação sem retrabalho.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'codigo',
    question: 'Preciso saber programar?',
    answer: 'Não. O sistema entrega tudo pronto para você só aplicar.',
  },
  {
    id: 'teste',
    question: 'Como funciona o teste?',
    answer: 'Você simula um projeto real antes de escolher o plano.',
  },
  {
    id: 'fidelidade',
    question: 'Tem fidelidade?',
    answer: 'Nenhuma. No mensal você cancela quando quiser.',
  },
  {
    id: 'acesso',
    question: 'Recebo na hora?',
    answer: 'Sim. O acesso libera assim que o pagamento confirma.',
  },
];
