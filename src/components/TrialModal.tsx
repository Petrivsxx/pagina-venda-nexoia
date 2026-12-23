import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Loader2,
  Monitor,
  RefreshCw,
  Smartphone,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PLANS, type PlanConfig } from '../lib/config';
import { STUDIO_EASE, STUDIO_SPRING } from '../lib/motion';
import {
  POPULAR_NICHES,
  PROJECT_GOALS,
  SUGGESTED_LOCATIONS,
  buildProjectBlueprint,
  extractCityName,
  getSimulatedLeads,
  validateLocation,
  validateNiche,
  type ProjectGoal,
  type ProjectType,
} from '../lib/promptBuilder';
import { cn } from '../lib/utils';
import { TrialMiniSitePreview, type ViewportMode } from './TrialMiniSitePreview';
import { Button } from './ui/button';

type WorkspaceMode = 'workspace' | 'paywall';
type ExecutionState = 'idle' | 'running' | 'ready';
type PreviewTab = 'preview' | 'prompt' | 'whatsapp';

interface TrialModalProps {
  open: boolean;
  onClose: () => void;
  getCheckoutUrl: (plan: PlanConfig) => string;
  onSelectCheckout: (plan: PlanConfig) => void;
  city: string;
  onCityChange: (city: string) => void;
  onNicheChange?: (niche: string) => void;
}

const GENERATION_DURATION_MS = 2800;

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: 'preview', label: 'Preview' },
  { id: 'prompt', label: 'Prompt' },
  { id: 'whatsapp', label: 'Script WhatsApp' },
];

function getGenerationStages(niche: string, location: string): string[] {
  const cleanCity = extractCityName(location);
  const cleanNiche = niche.trim() || 'seu nicho';
  return [
    `Analisando mercado local em ${cleanCity}...`,
    `Mapeando oportunidades para ${cleanNiche}...`,
    'Estruturando layout, serviços e FAQ...',
    'Compilando prompt e 3 scripts WhatsApp...',
  ];
}

export function TrialModal({
  open,
  onClose,
  getCheckoutUrl,
  onSelectCheckout,
  city,
  onCityChange,
  onNicheChange,
}: TrialModalProps) {
  const [mode, setMode] = useState<WorkspaceMode>('workspace');
  const [execState, setExecState] = useState<ExecutionState>('idle');
  const [projectType, setProjectType] = useState<ProjectType>('site');
  const [goal, setGoal] = useState<ProjectGoal>('agendamento');
  const [niche, setNiche] = useState('Barbearia');
  const [location, setLocation] = useState(city || 'Londrina, PR');
  const [variation, setVariation] = useState(0);
  const [nicheError, setNicheError] = useState('');
  const [locationError, setLocationError] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<string>('lead-1');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('preview');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const intervalRef = useRef<number | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (city && city !== location && !hasGenerated) {
      setLocation(city);
    }
  }, [city]);

  const leads = useMemo(
    () => getSimulatedLeads(niche, location),
    [niche, location]
  );

  const activeLead = useMemo(
    () => leads.find((item) => item.id === selectedLeadId) ?? leads[0],
    [leads, selectedLeadId]
  );

  const generationStages = useMemo(
    () => getGenerationStages(niche, location),
    [niche, location]
  );

  const activeBlueprint = useMemo(() => {
    if (!hasGenerated) return null;
    if (!validateNiche(niche).valid || !validateLocation(location).valid) {
      return null;
    }
    return buildProjectBlueprint({
      type: projectType,
      niche,
      location,
      goal,
      variation,
      companyName: activeLead?.name,
      leadStatus: activeLead?.status,
    });
  }, [activeLead, goal, hasGenerated, location, niche, projectType, variation]);

  const progress = Math.min(100, Math.round((elapsedMs / GENERATION_DURATION_MS) * 100));
  const secondsLeft = Math.max(0, Math.ceil((GENERATION_DURATION_MS - elapsedMs) / 1000));
  const stageIndex = Math.min(3, Math.floor((elapsedMs / GENERATION_DURATION_MS) * 4));

  const clearTimer = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      clearTimer();
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      const resetId = window.setTimeout(() => {
        setMode('workspace');
        setCopiedKey(null);
      }, 240);
      return () => window.clearTimeout(resetId);
    }
    return () => clearTimer();
  }, [open]);

  const finishGenerationImmediately = () => {
    clearTimer();
    setElapsedMs(GENERATION_DURATION_MS);
    setExecState('ready');
  };

  const runGeneration = (nextVariation: number, keepTab = false) => {
    const nicheCheck = validateNiche(niche);
    const locationCheck = validateLocation(location);

    setNicheError(nicheCheck.valid ? '' : (nicheCheck.error ?? 'Informe o nicho.'));
    setLocationError(
      locationCheck.valid ? '' : (locationCheck.error ?? 'Informe a cidade.')
    );

    if (!nicheCheck.valid || !locationCheck.valid) return;

    onCityChange(location.trim());
    onNicheChange?.(niche.trim());

    clearTimer();
    setMode('workspace');
    setVariation(nextVariation);
    setHasGenerated(true);
    setExecState('running');
    setElapsedMs(0);
    if (!keepTab) setPreviewTab('preview');
    setCopiedKey(null);

    const startedAt = performance.now();
    intervalRef.current = window.setInterval(() => {
      const nextElapsed = performance.now() - startedAt;
      if (nextElapsed >= GENERATION_DURATION_MS) {
        clearTimer();
        setElapsedMs(GENERATION_DURATION_MS);
        setExecState('ready');
      } else {
        setElapsedMs(nextElapsed);
      }
    }, 50);
  };

  const handleLocationUpdate = (value: string) => {
    setLocation(value);
    if (locationError) setLocationError('');
    if (validateLocation(value).valid) {
      onCityChange(value.trim());
    }
  };

  const handleNicheUpdate = (value: string) => {
    setNiche(value);
    if (nicheError) setNicheError('');
    if (validateNiche(value).valid) {
      onNicheChange?.(value.trim());
    }
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleCopyActiveTab = () => {
    if (!activeBlueprint) return;
    if (previewTab === 'whatsapp') {
      const joined = activeBlueprint.whatsappScripts
        .map((card) => `[${card.label}]\n${card.message}`)
        .join('\n\n---\n\n');
      void copyText('toolbar', joined);
      return;
    }
    void copyText('toolbar', activeBlueprint.prompt);
  };

  const handleRegenerateVariation = () => {
    if (!hasGenerated) {
      runGeneration(1, true);
      return;
    }
    const nextVar = variation + 1;
    setVariation(nextVar);
    setCopiedKey(null);
    setExecState('ready');
  };

  const cityOnly = extractCityName(location);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trial-workspace-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="absolute inset-0 bg-black/85"
            onClick={onClose}
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 14, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
            className={cn(
              'relative z-10 flex w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#090a0f] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]',
              mode === 'paywall' ? 'max-h-[88vh] max-w-xl' : 'h-[88vh] max-w-6xl'
            )}
          >
            {/* Topbar */}
            <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <h2
                  id="trial-workspace-title"
                  className="font-display text-sm font-semibold tracking-[-0.02em] text-white whitespace-nowrap"
                >
                  Nexo IA
                </h2>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
                  {mode === 'paywall' ? 'Planos' : 'Modo Teste'}
                </span>
                {mode === 'workspace' && hasGenerated && (
                  <span className="hidden truncate text-[11px] text-zinc-500 sm:inline">
                    {activeLead?.name} · {cityOnly} · Variação #{variation + 1}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar modo teste"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {mode === 'workspace' ? (
              <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
                {/* Coluna esquerda */}
                <aside className="flex shrink-0 flex-col justify-between overflow-y-auto border-b border-white/[0.07] bg-white/[0.015] p-4 sm:p-5 lg:w-[320px] lg:border-b-0 lg:border-r">
                  <div className="space-y-4">
                    {/* Site | App */}
                    <div
                      role="radiogroup"
                      aria-label="Tipo de projeto"
                      className="grid grid-cols-2 gap-1 rounded-full border border-white/[0.09] bg-white/[0.025] p-1"
                    >
                      {(
                        [
                          { id: 'site', label: 'Site', icon: Globe },
                          { id: 'app', label: 'App', icon: Smartphone },
                        ] as const
                      ).map((option) => {
                        const Icon = option.icon;
                        const selected = projectType === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            disabled={execState === 'running'}
                            onClick={() => setProjectType(option.id)}
                            className={cn(
                              'flex items-center justify-center gap-1.5 rounded-full py-2 font-display text-xs font-medium transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50',
                              selected
                                ? 'bg-white text-black'
                                : 'text-zinc-400 hover:text-zinc-200'
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{option.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Nicho */}
                    <div>
                      <label
                        htmlFor="ide-niche-input"
                        className="mb-1.5 block font-display text-xs font-medium text-zinc-200"
                      >
                        Nicho
                      </label>
                      <input
                        id="ide-niche-input"
                        type="text"
                        value={niche}
                        disabled={execState === 'running'}
                        onChange={(e) => handleNicheUpdate(e.target.value)}
                        placeholder="Ex.: Clínica, Barbearia"
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none disabled:opacity-50"
                      />
                      {nicheError && (
                        <p role="alert" className="mt-1 text-[11px] text-rose-400">
                          {nicheError}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {POPULAR_NICHES.map((item) => {
                          const active = niche.toLowerCase() === item.toLowerCase();
                          return (
                            <button
                              key={item}
                              type="button"
                              disabled={execState === 'running'}
                              onClick={() => handleNicheUpdate(item)}
                              className={cn(
                                'rounded-full border px-2.5 py-1 text-[11px] transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50',
                                active
                                  ? 'border-white/30 bg-white text-black font-medium'
                                  : 'border-white/[0.09] bg-white/[0.025] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                              )}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Cidade */}
                    <div>
                      <label
                        htmlFor="ide-city-input"
                        className="mb-1.5 block font-display text-xs font-medium text-zinc-200"
                      >
                        Cidade
                      </label>
                      <input
                        id="ide-city-input"
                        type="text"
                        value={location}
                        disabled={execState === 'running'}
                        onChange={(e) => handleLocationUpdate(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && execState !== 'running') {
                            runGeneration(variation);
                          }
                        }}
                        placeholder="Ex.: Londrina, PR"
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none disabled:opacity-50"
                      />
                      {locationError && (
                        <p role="alert" className="mt-1 text-[11px] text-rose-400">
                          {locationError}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {SUGGESTED_LOCATIONS.map((item) => {
                          const active = location.toLowerCase() === item.toLowerCase();
                          return (
                            <button
                              key={item}
                              type="button"
                              disabled={execState === 'running'}
                              onClick={() => handleLocationUpdate(item)}
                              className={cn(
                                'rounded-full border px-2.5 py-1 text-[11px] transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50',
                                active
                                  ? 'border-white/30 bg-white text-black font-medium'
                                  : 'border-white/[0.09] bg-white/[0.025] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                              )}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Objetivo */}
                    <div>
                      <span className="mb-1.5 flex items-center gap-1.5 font-display text-xs font-medium text-zinc-200">
                        <Target className="h-3 w-3 text-sky-300" aria-hidden="true" />
                        Objetivo
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Objetivo da página"
                        className="flex flex-wrap gap-1.5"
                      >
                        {PROJECT_GOALS.map((item) => {
                          const active = goal === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              disabled={execState === 'running'}
                              onClick={() => setGoal(item.id)}
                              className={cn(
                                'rounded-full border px-2.5 py-1 text-[11px] transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50',
                                active
                                  ? 'border-sky-300/40 bg-sky-400/15 font-medium text-sky-200'
                                  : 'border-white/[0.09] bg-white/[0.025] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                              )}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="mt-5 space-y-2">
                    <Button
                      size="sm"
                      onClick={() => runGeneration(variation)}
                      disabled={execState === 'running'}
                      className="h-10 w-full text-xs"
                    >
                      {execState === 'running' ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          <span>Gerando... {progress}%</span>
                        </>
                      ) : hasGenerated ? (
                        'Atualizar operação'
                      ) : (
                        'Gerar operação'
                      )}
                    </Button>

                    <button
                      type="button"
                      disabled={execState === 'running'}
                      onClick={handleRegenerateVariation}
                      className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.025] font-display text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white disabled:opacity-40 cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Regerar variação
                    </button>
                  </div>
                </aside>

                {/* Área principal */}
                <div className="flex min-h-0 flex-1 flex-col bg-[#06070b]">
                  {/* Toolbar */}
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.015] px-4 py-2">
                    <div
                      role="tablist"
                      aria-label="Modos do resultado"
                      className="no-scrollbar isolate flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.025] p-0.5"
                    >
                      {PREVIEW_TABS.map((tab) => {
                        const active = previewTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            disabled={execState !== 'ready'}
                            onClick={() => {
                              setPreviewTab(tab.id);
                              setCopiedKey(null);
                            }}
                            className={cn(
                              'relative rounded-full px-3 py-1.5 font-display text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
                              active && execState === 'ready'
                                ? 'text-black'
                                : 'text-zinc-400 hover:text-zinc-200'
                            )}
                          >
                            {active && execState === 'ready' && (
                              <motion.span
                                layoutId="ide-canvas-tab"
                                transition={
                                  prefersReducedMotion ? { duration: 0 } : STUDIO_SPRING
                                }
                                className="absolute inset-0 -z-10 rounded-full bg-white"
                              />
                            )}
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {previewTab === 'preview' && execState === 'ready' && (
                        <div
                          role="radiogroup"
                          aria-label="Tamanho da prévia"
                          className="flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.025] p-0.5"
                        >
                          <button
                            type="button"
                            role="radio"
                            aria-checked={viewport === 'desktop'}
                            aria-label="Visualização desktop"
                            onClick={() => setViewport('desktop')}
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-display text-[10px] font-medium transition-colors cursor-pointer',
                              viewport === 'desktop'
                                ? 'bg-white/15 text-white'
                                : 'text-zinc-400 hover:text-zinc-200'
                            )}
                          >
                            <Monitor className="h-3 w-3" aria-hidden="true" />
                            <span className="hidden sm:inline">Desktop</span>
                          </button>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={viewport === 'mobile'}
                            aria-label="Visualização mobile"
                            onClick={() => setViewport('mobile')}
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-display text-[10px] font-medium transition-colors cursor-pointer',
                              viewport === 'mobile'
                                ? 'bg-white/15 text-white'
                                : 'text-zinc-400 hover:text-zinc-200'
                            )}
                          >
                            <Smartphone className="h-3 w-3" aria-hidden="true" />
                            <span className="hidden sm:inline">Mobile</span>
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyActiveTab}
                        disabled={execState !== 'ready'}
                        aria-label="Copiar conteúdo"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-display text-[11px] font-medium text-zinc-200 transition-all hover:bg-white/[0.09] hover:text-white active:scale-[0.98] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                      >
                        {copiedKey === 'toolbar' ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            Copiar
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Resumo de oportunidades do nicho na cidade */}
                  {execState === 'ready' && activeBlueprint && (
                    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-white/[0.015] px-4 py-2 text-[11px] sm:px-5">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-zinc-400">
                        <span>
                          <strong className="font-semibold text-white tabular-nums">
                            {activeBlueprint.estimatedOpportunities}
                          </strong>{' '}
                          oportunidades em {cityOnly}
                        </span>
                        <span className="tabular-nums">
                          <strong className="font-medium text-sky-300">
                            {activeBlueprint.withoutSiteCount}
                          </strong>{' '}
                          sem site
                        </span>
                        <span className="tabular-nums">
                          <strong className="font-medium text-zinc-200">
                            {activeBlueprint.outdatedSiteCount}
                          </strong>{' '}
                          site antigo
                        </span>
                      </div>
                      <span className="text-[10.5px] text-emerald-300 tabular-nums">
                        Ticket médio: {activeBlueprint.estimatedTicket}
                      </span>
                    </div>
                  )}

                  {/* Área central */}
                  <div className="relative min-h-0 flex-1 overflow-y-auto">
                    <AnimatePresence mode="wait">
                      {execState === 'idle' && (
                        <motion.div
                          key="canvas-idle"
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: STUDIO_EASE }}
                          className="flex h-full min-h-[260px] flex-col items-center justify-center p-6 text-center"
                        >
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.04] text-sky-300">
                            <Sparkles className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <p className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-white">
                            Pronto para operar em {cityOnly}
                          </p>
                          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-zinc-400">
                            Defina o tipo, nicho, cidade e objetivo ao lado para gerar o Preview completo, o Prompt estruturado e os 3 scripts de WhatsApp.
                          </p>
                        </motion.div>
                      )}

                      {execState === 'running' && (
                        <motion.div
                          key="canvas-running"
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.24, ease: STUDIO_EASE }}
                          className="flex h-full min-h-[260px] items-center justify-center p-6"
                        >
                          <div className="w-full max-w-md rounded-3xl border border-white/[0.09] bg-white/[0.03] p-6">
                            <div className="flex items-center justify-between gap-3">
                              <span className="inline-flex items-center gap-2 font-display text-xs font-medium text-white">
                                <Loader2
                                  className="h-3.5 w-3.5 animate-spin text-sky-300"
                                  aria-hidden="true"
                                />
                                Gerando operação
                              </span>
                              <span className="font-display text-xs font-semibold text-zinc-300 tabular-nums">
                                {progress}% · {secondsLeft}s
                              </span>
                            </div>

                            <div
                              role="progressbar"
                              aria-valuenow={progress}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-label="Progresso da geração"
                              className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
                            >
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-white transition-[width] duration-75 ease-linear"
                                style={{ width: `${progress}%` }}
                              />
                            </div>

                            <div className="mt-5 space-y-2.5">
                              {generationStages.map((stageLabel, idx) => {
                                const done = idx < stageIndex;
                                const active = idx === stageIndex;
                                return (
                                  <div
                                    key={stageLabel}
                                    className="flex items-center gap-2.5 text-xs"
                                  >
                                    <span
                                      className={cn(
                                        'flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] transition-colors',
                                        done && 'bg-sky-400 text-black',
                                        active &&
                                          'border border-sky-300/70 bg-sky-400/15 text-sky-200',
                                        !done && !active && 'border border-white/10 text-zinc-600'
                                      )}
                                    >
                                      {done ? (
                                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                                      ) : (
                                        idx + 1
                                      )}
                                    </span>
                                    <span
                                      className={cn(
                                        'transition-colors',
                                        done && 'text-zinc-400',
                                        active && 'font-medium text-white',
                                        !done && !active && 'text-zinc-600'
                                      )}
                                    >
                                      {stageLabel}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>

                            <div className="mt-5 flex justify-end border-t border-white/[0.06] pt-3.5">
                              <button
                                type="button"
                                onClick={finishGenerationImmediately}
                                className="font-display text-xs font-medium text-sky-300 transition-colors hover:text-white cursor-pointer"
                              >
                                Concluir agora →
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {execState === 'ready' && activeBlueprint && (
                        <motion.div
                          key={`canvas-ready-${previewTab}`}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: STUDIO_EASE }}
                          className="h-full"
                        >
                          {previewTab === 'preview' && (
                            <TrialMiniSitePreview
                              projectType={projectType}
                              niche={niche}
                              location={location}
                              lead={activeLead}
                              viewport={viewport}
                              blueprint={activeBlueprint}
                            />
                          )}

                          {previewTab === 'prompt' && (
                            <div className="p-4 sm:p-5">
                              <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0c12]">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-white/[0.025] px-4 py-2.5 text-[11px] text-zinc-400">
                                  <span className="font-display font-medium text-zinc-200">
                                    Prompt estruturado · {activeBlueprint.typeLabel} ·{' '}
                                    {activeBlueprint.goalLabel}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => copyText('prompt-card', activeBlueprint.prompt)}
                                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] font-medium text-zinc-200 transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer"
                                  >
                                    {copiedKey === 'prompt-card' ? (
                                      <>
                                        <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                        Copiado
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="h-3 w-3" aria-hidden="true" />
                                        Copiar prompt
                                      </>
                                    )}
                                  </button>
                                </div>
                                <pre className="overflow-y-auto p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-200">
                                  {activeBlueprint.prompt}
                                </pre>
                              </div>
                            </div>
                          )}

                          {previewTab === 'whatsapp' && (
                            <div className="space-y-3 p-4 sm:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <p className="font-display text-sm font-semibold text-white">
                                    Cadência para {activeLead?.name ?? niche}
                                  </p>
                                  <p className="text-[11px] text-zinc-400">
                                    {activeLead?.district ?? location} ·{' '}
                                    {activeLead?.status ?? 'Sem site'}
                                  </p>
                                </div>
                                <span className="text-[11px] text-zinc-500">
                                  3 mensagens prontas
                                </span>
                              </div>

                              <div className="grid grid-cols-1 gap-3">
                                {activeBlueprint.whatsappScripts.map((script) => {
                                  const isCopied = copiedKey === script.id;
                                  return (
                                    <div
                                      key={script.id}
                                      className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0c12]"
                                    >
                                      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] bg-white/[0.025] px-4 py-2.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <span className="font-display text-xs font-semibold text-white">
                                            {script.label}
                                          </span>
                                          <span className="text-[10.5px] text-zinc-500">
                                            · {script.timing}
                                          </span>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => copyText(script.id, script.message)}
                                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-display text-[10.5px] font-medium text-zinc-200 transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer"
                                        >
                                          {isCopied ? (
                                            <>
                                              <Check
                                                className="h-3 w-3 text-emerald-400"
                                                aria-hidden="true"
                                              />
                                              Copiado
                                            </>
                                          ) : (
                                            <>
                                              <Copy className="h-3 w-3" aria-hidden="true" />
                                              Copiar
                                            </>
                                          )}
                                        </button>
                                      </div>
                                      <div className="p-4">
                                        <pre className="font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-200 sm:text-[13px]">
                                          {script.message}
                                        </pre>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            ) : (
              <motion.div
                key="ide-paywall"
                initial={prefersReducedMotion ? false : { y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.22, ease: STUDIO_EASE }}
                className="overflow-y-auto p-6 sm:p-7"
              >
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                  Escolha seu plano.
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Acesso imediato. Cancele quando quiser.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {PLANS.map((plan) => {
                    const isAnnual = plan.id === 'anual';
                    return (
                      <div
                        key={plan.id}
                        className={cn(
                          'flex flex-col justify-between rounded-2xl border p-5',
                          isAnnual
                            ? 'border-sky-400/40 bg-white/[0.055]'
                            : 'border-white/[0.09] bg-white/[0.03]'
                        )}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-base font-semibold text-white">
                              {plan.name}
                            </span>
                            {plan.badge && (
                              <span className="rounded-full border border-sky-300/30 bg-sky-400/12 px-2.5 py-0.5 font-display text-[10px] font-medium text-sky-200 whitespace-nowrap">
                                {plan.badge}
                              </span>
                            )}
                          </div>

                          <div className="mt-3 flex items-baseline gap-1 tabular-nums">
                            <span className="font-display text-sm text-zinc-400">R$</span>
                            <span className="font-display text-3xl font-semibold leading-none tracking-[-0.03em] text-white">
                              {plan.billingTotal.toLocaleString('pt-BR', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                            <span className="text-xs text-zinc-400">
                              {plan.billingIntervalLabel}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-zinc-400">
                            {plan.description}
                          </p>
                        </div>

                        <Button
                          asChild
                          variant={isAnnual ? 'default' : 'outline'}
                          size="sm"
                          className="mt-5 w-full"
                        >
                          <a
                            href={getCheckoutUrl(plan)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => onSelectCheckout(plan)}
                          >
                            {plan.ctaLabel}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </Button>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setMode('workspace')}
                    className="inline-flex items-center gap-1.5 font-display text-xs text-zinc-400 transition-colors hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Voltar ao modo teste
                  </button>
                  <span className="text-xs text-zinc-500">Cakto</span>
                </div>
              </motion.div>
            )}

            {/* Rodapé com leads clicáveis sincronizados à cidade + Exportar */}
            {mode === 'workspace' && (
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-white/[0.02] px-4 py-2.5 sm:px-5">
                <div className="no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto">
                  {leads.map((lead) => {
                    const active = activeLead?.id === lead.id;
                    return (
                      <button
                        key={lead.id}
                        type="button"
                        onClick={() => {
                          setSelectedLeadId(lead.id);
                          setCopiedKey(null);
                          if (!hasGenerated && validateNiche(niche).valid && validateLocation(location).valid) {
                            setHasGenerated(true);
                            setExecState('ready');
                          }
                        }}
                        className={cn(
                          'inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-[11px] transition-all cursor-pointer whitespace-nowrap',
                          active
                            ? 'border-white/30 bg-white/[0.11] text-white'
                            : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:border-white/[0.15] hover:text-zinc-200'
                        )}
                      >
                        <span className="font-medium">{lead.name}</span>
                        <span className="hidden text-[10px] text-zinc-500 sm:inline">
                          {cityOnly}
                        </span>
                        <span
                          className={cn(
                            'rounded-full px-1.5 py-0.5 text-[9px] font-medium',
                            lead.status === 'Sem site'
                              ? 'bg-sky-400/15 text-sky-300'
                              : 'bg-white/[0.08] text-zinc-300'
                          )}
                        >
                          {lead.status}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <Button
                  size="sm"
                  onClick={() => setMode('paywall')}
                  className="h-8 shrink-0 px-4 text-xs"
                >
                  Exportar
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
