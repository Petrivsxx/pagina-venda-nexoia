import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Globe, MapPin, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { STUDIO_EASE, STUDIO_SPRING } from '../lib/motion';
import { extractCityName, getSimulatedLeads } from '../lib/promptBuilder';
import { cn } from '../lib/utils';

type ComparisonMode = 'antes' | 'depois';
type FeatureTabId = 'prospeccao' | 'prompts' | 'entrega';

interface ValueSectionProps {
  city?: string;
  niche?: string;
}

const COMPARISON_DATA: Record<
  ComparisonMode,
  {
    status: string;
    badge: string;
    heading: string;
    text: string;
    metrics: { label: string; value: string; accent: boolean }[];
  }
> = {
  antes: {
    status: 'Fluxo manual',
    badge: '7 etapas',
    heading: 'Operação lenta e manual',
    text: 'Horas procurando clientes no mapa, montando briefing do zero e perdendo tempo no código.',
    metrics: [
      { label: 'Tempo', value: '6–8h', accent: false },
      { label: 'Etapas', value: '7 manuais', accent: false },
      { label: 'Resposta', value: '4%', accent: false },
    ],
  },
  depois: {
    status: 'Fluxo ativo',
    badge: '2 etapas',
    heading: 'Execução enxuta em minutos',
    text: 'Escolha o nicho e a cidade. O sistema entrega o projeto, o prompt e os scripts prontos para vender.',
    metrics: [
      { label: 'Tempo', value: '~8 min', accent: true },
      { label: 'Etapas', value: '2 cliques', accent: true },
      { label: 'Resposta', value: '18%', accent: true },
    ],
  },
};

const FEATURE_TABS: { id: FeatureTabId; label: string }[] = [
  { id: 'prospeccao', label: 'Prospecção' },
  { id: 'prompts', label: 'Prompts prontos' },
  { id: 'entrega', label: 'Entrega rápida' },
];

const PROMPT_LINES_AFTER = [
  { step: 'Estrutura', text: 'Hero minimalista + proposta local + CTA WhatsApp' },
  { step: 'Copy', text: 'Headlines diretas focadas no público da região' },
  { step: 'Componentes', text: 'Serviços, preços, prova social e FAQ responsivo' },
] as const;

const PROMPT_LINES_BEFORE = [
  { step: 'Briefing', text: 'Rascunho manual em documento sem padrão de seção' },
  { step: 'Copy', text: 'Texto genérico reescrito do zero para cada cliente' },
  { step: 'Ajustes', text: 'Várias idas e vindas para alinhar layout no celular' },
] as const;

const DELIVERY_STEPS_AFTER = [
  { label: 'Briefing estruturado', status: 'Concluído' },
  { label: 'Interface responsiva', status: 'Pronta' },
  { label: 'Scripts WhatsApp', status: 'Gerados' },
] as const;

const DELIVERY_STEPS_BEFORE = [
  { label: 'Briefing estruturado', status: 'Pendente' },
  { label: 'Interface responsiva', status: 'Em revisão' },
  { label: 'Scripts WhatsApp', status: 'Manual' },
] as const;

function ProspectingPipeline({
  reduced,
  comparison,
  city,
  niche,
}: {
  reduced: boolean | null;
  comparison: ComparisonMode;
  city: string;
  niche: string;
}) {
  const isAfter = comparison === 'depois';
  const cityOnly = extractCityName(city);
  const dynamicLeads = useMemo(
    () => getSimulatedLeads(niche || 'Clínica', city || 'Curitiba, PR'),
    [niche, city]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className={cn(
              'relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
              isAfter
                ? 'border-sky-400/25 bg-sky-400/[0.05]'
                : 'border-white/[0.12] bg-white/[0.025]'
            )}
          >
            {!reduced && isAfter && (
              <>
                <motion.span
                  className="absolute inset-0 rounded-full border border-sky-400/40"
                  animate={{ scale: [1, 1.55], opacity: [0.65, 0] }}
                  transition={{
                    duration: 2.2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: 'easeOut',
                  }}
                />
                <motion.span
                  className="absolute inset-1.5 rounded-full border border-white/25"
                  animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
                  transition={{
                    duration: 2.2,
                    delay: 0.9,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: 'easeOut',
                  }}
                />
                <motion.span
                  className="absolute left-1/2 top-1/2 h-px w-5 origin-left bg-gradient-to-r from-sky-300 to-transparent"
                  animate={{ rotate: [0, 360] }}
                  transition={{
                    duration: 3.4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: 'linear',
                  }}
                />
              </>
            )}
            <span
              className={cn(
                'h-2 w-2 rounded-full transition-colors duration-300',
                isAfter ? 'bg-sky-300' : 'bg-zinc-500'
              )}
            />
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
              {isAfter ? 'Clientes certos, no seu mapa.' : 'Busca manual um por um.'}
            </h3>
            <p className="text-xs text-zinc-400 sm:text-sm">
              {isAfter
                ? `Empresas qualificadas encontradas em ${cityOnly}.`
                : `Pesquisa aberta no navegador sem filtro em ${cityOnly}.`}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-zinc-300 whitespace-nowrap">
          <MapPin className="h-3 w-3 text-sky-300" aria-hidden="true" />
          {cityOnly}
        </span>
      </div>

      {/* Linha do tempo vertical conectando os 3 negócios da cidade */}
      <div className="relative pl-6">
        <span
          aria-hidden="true"
          className={cn(
            'absolute bottom-5 left-[7px] top-5 w-px transition-colors duration-300',
            isAfter
              ? 'bg-gradient-to-b from-sky-400/45 via-white/15 to-transparent'
              : 'bg-white/[0.09]'
          )}
        />

        <div className="space-y-3">
          {dynamicLeads.map((lead, idx) => {
            const dotClass = !isAfter
              ? 'bg-zinc-500'
              : lead.status === 'Sem site'
                ? 'bg-sky-400'
                : 'bg-emerald-400';
            const pingClass =
              lead.status === 'Sem site' ? 'bg-sky-400/60' : 'bg-emerald-400/60';
            const tagLabel = isAfter ? lead.status : 'Sem triagem';
            const tagClass = !isAfter
              ? 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
              : lead.status === 'Sem site'
                ? 'bg-sky-400/10 text-sky-300 border-sky-400/20'
                : 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20';

            return (
              <motion.div
                key={`${lead.id}-${cityOnly}-${comparison}`}
                initial={reduced ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.34,
                  delay: idx * 0.08,
                  ease: STUDIO_EASE,
                }}
                className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-4 py-3.5 transition-colors duration-200 hover:border-white/[0.14] hover:bg-white/[0.04]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-1/2 flex h-3 w-3 -translate-y-1/2 items-center justify-center"
                >
                  {!reduced && isAfter && (
                    <span
                      className={cn(
                        'absolute h-full w-full animate-ping rounded-full',
                        pingClass
                      )}
                    />
                  )}
                  <span className={cn('relative h-2 w-2 rounded-full', dotClass)} />
                </span>

                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-zinc-100">
                    {lead.name}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {lead.district} · {lead.rating} ★
                  </p>
                </div>

                <span
                  className={cn(
                    'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap',
                    tagClass
                  )}
                >
                  {tagLabel}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PromptTerminalPipeline({
  reduced,
  comparison,
}: {
  reduced: boolean | null;
  comparison: ComparisonMode;
}) {
  const isAfter = comparison === 'depois';
  const lines = isAfter ? PROMPT_LINES_AFTER : PROMPT_LINES_BEFORE;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
          {isAfter ? 'Estrutura pronta para colar.' : 'Briefing feito do zero toda vez.'}
        </h3>
        <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
          {isAfter
            ? 'Gere a estrutura exata sem quebrar a cabeça.'
            : 'Horas gastas organizando seções, copy e requisitos.'}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090b11]/90">
        <div className="flex h-8 items-center justify-between border-b border-white/[0.06] px-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </div>
          <span className="flex items-center gap-1.5 text-[10px] text-zinc-400">
            {isAfter ? (
              <Sparkles className="h-3 w-3 text-sky-300" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-3 w-3 text-zinc-500" aria-hidden="true" />
            )}
            {isAfter ? 'Estrutura → Copy → Componentes' : 'Rascunho → Revisão → Retrabalho'}
          </span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          {lines.map((line, idx) => (
            <motion.div
              key={`${line.step}-${comparison}`}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.12,
                ease: STUDIO_EASE,
              }}
              className="flex items-start gap-3 text-xs sm:text-sm"
            >
              <span
                className={cn(
                  'mt-0.5 shrink-0 rounded-full px-2 py-0.5 font-display text-[10px] font-medium',
                  isAfter ? 'bg-sky-400/12 text-sky-300' : 'bg-white/[0.06] text-zinc-400'
                )}
              >
                {line.step}
              </span>
              <span className="leading-relaxed text-zinc-300">{line.text}</span>
            </motion.div>
          ))}

          <div className="flex items-center gap-2 border-t border-white/[0.06] pt-3 text-xs text-zinc-400">
            {isAfter ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Prompt pronto para aplicar em segundos</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                <span>Média de 2h–3h apenas estruturando a proposta</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DeliveryPipeline({
  reduced,
  comparison,
}: {
  reduced: boolean | null;
  comparison: ComparisonMode;
}) {
  const isAfter = comparison === 'depois';
  const steps = isAfter ? DELIVERY_STEPS_AFTER : DELIVERY_STEPS_BEFORE;
  const pct = isAfter ? '100%' : '35%';

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
          {isAfter ? 'Do briefing à aprovação.' : 'Entrega travada em revisões.'}
        </h3>
        <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
          {isAfter
            ? 'Sites e apps limpos, prontos para aprovação.'
            : 'Sem padrão de entrega, cada projeto leva dias para fechar.'}
        </p>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-display font-medium text-zinc-200">
            Status da entrega
          </span>
          <span
            className={cn(
              'font-display font-semibold tabular-nums',
              isAfter ? 'text-sky-300' : 'text-zinc-400'
            )}
          >
            {pct}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            key={comparison}
            initial={reduced ? { width: pct } : { width: isAfter ? '35%' : '18%' }}
            animate={{ width: pct }}
            transition={{ duration: 0.65, ease: STUDIO_EASE }}
            className={cn(
              'h-full rounded-full',
              isAfter
                ? 'bg-gradient-to-r from-sky-400 to-emerald-400'
                : 'bg-zinc-500'
            )}
          />
        </div>
      </div>

      <motion.div
        key={`delivery-${comparison}`}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: STUDIO_EASE }}
        className={cn(
          'rounded-2xl border p-4 sm:p-5',
          isAfter
            ? 'border-emerald-400/20 bg-white/[0.025]'
            : 'border-white/[0.08] bg-white/[0.02]'
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                isAfter
                  ? 'bg-emerald-400/15 text-emerald-300'
                  : 'bg-white/[0.06] text-zinc-400'
              )}
            >
              {isAfter ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                {isAfter ? 'Pronto para aprovação' : 'Aguardando ajustes manuais'}
              </p>
              <p className="text-xs text-zinc-400">
                {isAfter
                  ? 'Link demonstrativo gerado no mesmo dia'
                  : 'Prazo médio de 4 a 7 dias úteis'}
              </p>
            </div>
          </div>

          <span className="hidden items-center gap-1 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300 sm:inline-flex">
            <Globe
              className={cn('h-3 w-3', isAfter ? 'text-sky-300' : 'text-zinc-500')}
              aria-hidden="true"
            />
            {isAfter ? 'Online' : 'Rascunho'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 border-t border-white/[0.06] pt-3.5 sm:grid-cols-3">
          {steps.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-2 sm:block">
              <p className="text-[11px] text-zinc-400">{item.label}</p>
              <p
                className={cn(
                  'font-display text-xs font-medium',
                  isAfter ? 'text-emerald-300' : 'text-zinc-500'
                )}
              >
                {item.status}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function ValueSection({
  city = 'Londrina, PR',
  niche = 'Clínica',
}: ValueSectionProps) {
  const [comparison, setComparison] = useState<ComparisonMode>('depois');
  const [activeTab, setActiveTab] = useState<FeatureTabId>('prospeccao');
  const prefersReducedMotion = useReducedMotion();
  const data = COMPARISON_DATA[comparison];

  return (
    <section
      id="recursos"
      aria-labelledby="recursos-titulo"
      className="relative scroll-mt-20 px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-14"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna esquerda: Card rounded-3xl com micro-indicadores dinâmicos */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />

              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-400">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      {!prefersReducedMotion && comparison === 'depois' && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                      )}
                      <span
                        className={cn(
                          'relative inline-flex h-2 w-2 rounded-full transition-colors duration-300',
                          comparison === 'depois' ? 'bg-emerald-400' : 'bg-zinc-500'
                        )}
                      />
                    </span>
                    {data.status}
                  </span>

                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-display text-[10px] font-medium text-zinc-400 tabular-nums">
                    {data.badge}
                  </span>
                </div>

                <h2
                  id="recursos-titulo"
                  className="font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[32px] md:text-[34px]"
                >
                  Menos braçal. Mais resultado.
                </h2>

                <div className="mt-6">
                  <div
                    role="radiogroup"
                    aria-label="Comparativo Antes e Depois"
                    className="relative isolate inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
                  >
                    {(
                      [
                        { id: 'antes', label: 'Antes' },
                        { id: 'depois', label: 'Com Nexo IA' },
                      ] as const
                    ).map((item) => {
                      const isActive = comparison === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          onClick={() => setComparison(item.id)}
                          className={cn(
                            'relative z-10 rounded-full px-4 py-1.5 font-display text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:px-5 sm:py-2 sm:text-sm',
                            isActive ? 'text-black' : 'text-zinc-400 hover:text-zinc-200'
                          )}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="comparison-toggle-pill"
                              transition={prefersReducedMotion ? { duration: 0 } : STUDIO_SPRING}
                              className="absolute inset-0 -z-10 rounded-full bg-white"
                            />
                          )}
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 min-h-[104px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={comparison}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: STUDIO_EASE }}
                      >
                        <p
                          className={cn(
                            'font-display text-base font-semibold tracking-[-0.02em] sm:text-lg',
                            comparison === 'depois' ? 'text-white' : 'text-zinc-300'
                          )}
                        >
                          {data.heading}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                          {data.text}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Métricas dinâmicas */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4">
                {data.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <p className="truncate text-[10px] text-zinc-500">{metric.label}</p>
                    <p
                      className={cn(
                        'mt-0.5 font-display text-xs font-semibold transition-colors duration-300 tabular-nums',
                        metric.accent ? 'text-emerald-300' : 'text-zinc-400'
                      )}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Coluna direita: Pipeline reativo ao toggle Antes / Com Nexo IA e à cidade */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(56,189,248,0.08) 0%, rgba(6,6,9,0) 70%)',
              }}
            />

            <div
              role="tablist"
              aria-label="Recursos da plataforma"
              className="no-scrollbar isolate inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
            >
              {FEATURE_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'relative rounded-full px-3.5 py-1.5 font-display text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:px-4 sm:py-2 sm:text-sm',
                      isSelected ? 'text-black' : 'text-zinc-400 hover:text-zinc-200'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="feature-tab-indicator"
                        transition={prefersReducedMotion ? { duration: 0 } : STUDIO_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-white"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${comparison}`}
                  id={`panel-${activeTab}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${activeTab}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: STUDIO_EASE }}
                >
                  {activeTab === 'prospeccao' && (
                    <ProspectingPipeline
                      reduced={prefersReducedMotion}
                      comparison={comparison}
                      city={city}
                      niche={niche}
                    />
                  )}
                  {activeTab === 'prompts' && (
                    <PromptTerminalPipeline
                      reduced={prefersReducedMotion}
                      comparison={comparison}
                    />
                  )}
                  {activeTab === 'entrega' && (
                    <DeliveryPipeline
                      reduced={prefersReducedMotion}
                      comparison={comparison}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
