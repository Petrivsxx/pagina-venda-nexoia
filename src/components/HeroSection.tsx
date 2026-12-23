import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, Star, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_DURATION, STUDIO_EASE } from '../lib/motion';
import { HeroDashboardPreview } from './HeroDashboardPreview';
import { BackgroundPaths } from './ui/background-paths';
import { Button } from './ui/button';

interface HeroSectionProps {
  onStartTrial: (source: string) => void;
  /**
   * Para ativar seu vídeo real, passe a URL MP4/WebM nesta prop
   * ou substitua o player abaixo por uma tag `<video>`.
   */
  videoSrc?: string;
  poster?: string;
}

const PREVIEW_STEPS = [
  {
    step: '01',
    title: 'Nicho e cidade',
    detail: 'Mapeie empresas prontas para fechar na sua região.',
  },
  {
    step: '02',
    title: 'Prompts prontos',
    detail: 'Gere a estrutura exata sem quebrar a cabeça.',
  },
  {
    step: '03',
    title: 'Entrega rápida',
    detail: 'Sites e apps limpos, prontos para aprovação.',
  },
] as const;

function B2BLogoStrip() {
  return (
    <div className="mt-5 flex w-full max-w-2xl flex-col items-center gap-3 border-t border-white/[0.06] pt-4 sm:flex-row sm:justify-between sm:gap-6">
      <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
        <span
          className="inline-flex items-center gap-0.5 text-zinc-200"
          aria-label="Avaliação 5 de 5 estrelas"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className="h-3 w-3 fill-zinc-200 text-zinc-200"
              aria-hidden="true"
            />
          ))}
        </span>
        <span className="text-[11.5px] font-medium text-zinc-400">
          Usado por operações B2B
        </span>
      </div>

      <div
        aria-label="Empresas B2B"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-zinc-500 sm:flex-nowrap sm:justify-end sm:gap-x-6"
      >
        {/* Vértice */}
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-tight opacity-75 transition-opacity duration-200 hover:opacity-100 whitespace-nowrap">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 fill-current"
            aria-hidden="true"
          >
            <path d="M8 1.5 14.5 13H11.6L8 6.4 4.4 13H1.5L8 1.5Z" />
          </svg>
          Vértice
        </span>

        {/* Kora Health */}
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-tight opacity-75 transition-opacity duration-200 hover:opacity-100 whitespace-nowrap">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 fill-current"
            aria-hidden="true"
          >
            <rect x="6.5" y="2" width="3" height="12" rx="1" />
            <rect x="2" y="6.5" width="12" height="3" rx="1" />
          </svg>
          Kora
        </span>

        {/* Alvorada */}
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-tight opacity-75 transition-opacity duration-200 hover:opacity-100 whitespace-nowrap">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 fill-none stroke-current"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M2 11.5h12" strokeLinecap="round" />
            <path d="M4.5 11.5a3.5 3.5 0 0 1 7 0" strokeLinecap="round" />
          </svg>
          Alvorada
        </span>

        {/* Nordic Pay */}
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-tight opacity-75 transition-opacity duration-200 hover:opacity-100 whitespace-nowrap">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 fill-current"
            aria-hidden="true"
          >
            <rect x="2" y="3.5" width="3" height="9" rx="1" />
            <rect x="6.5" y="2" width="3" height="12" rx="1" />
            <rect x="11" y="5" width="3" height="6" rx="1" />
          </svg>
          Nordic Pay
        </span>
      </div>
    </div>
  );
}

export function HeroSection({
  onStartTrial,
  videoSrc,
  poster,
}: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="topo" aria-label="Apresentação">
      <BackgroundPaths>
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-8 pt-[72px] text-center sm:px-8 md:pb-12 md:pt-[76px]">
          {/* 2. Badge superior */}
          <motion.span
            initial={prefersReducedMotion ? false : { y: 6 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, ease: STUDIO_EASE }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1 font-display text-[11px] font-medium tracking-wide text-zinc-200"
          >
            <Zap
              className="h-3 w-3 text-sky-300"
              aria-hidden="true"
            />
            Automação de Vendas com IA
          </motion.span>

          {/* 3. Headline principal */}
          <motion.h1
            initial={prefersReducedMotion ? false : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, delay: 0.04, ease: STUDIO_EASE }}
            className="font-display mx-auto mt-3.5 max-w-2xl text-balance text-[30px] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[40px] lg:text-[46px]"
          >
            Transforme seu tempo em vendas automáticas.
          </motion.h1>

          {/* 4. Subheadline */}
          <motion.p
            initial={prefersReducedMotion ? false : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, delay: 0.08, ease: STUDIO_EASE }}
            className="mx-auto mt-2.5 max-w-xl text-balance text-sm leading-relaxed text-zinc-400 sm:text-[15px]"
          >
            A inteligência que sua operação precisa para escalar no automático.
          </motion.p>

          {/* 5. Player central de demonstração com interface realista do CRM */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, delay: 0.12, ease: STUDIO_EASE }}
            className="mx-auto mt-5 w-full max-w-[760px]"
          >
            <div className="group relative flex h-[238px] w-full flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0a0d14] transition-colors duration-300 hover:border-white/[0.2] sm:h-[296px] lg:h-[310px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
              />

              {/* Barra mínima de janela */}
              <div className="relative z-10 flex h-8 shrink-0 items-center justify-between border-b border-white/[0.06] bg-white/[0.025] px-3.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                </div>
                <span className="text-[10px] font-medium tracking-wide text-zinc-500">
                  app.nexoia.com.br
                </span>
                <span className="text-[10px] text-zinc-500 tabular-nums">
                  7 dias
                </span>
              </div>

              <div className="relative min-h-0 flex-1 overflow-hidden">
                <AnimatePresence initial={false} mode="wait">
                  {!isPlaying ? (
                    <motion.div
                      key="video-poster"
                      initial={false}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: STUDIO_EASE }}
                      className="relative h-full w-full"
                    >
                      {/* Dashboard CRM realista ao fundo */}
                      <div className="h-full w-full opacity-[0.88] transition-opacity duration-300 group-hover:opacity-100">
                        <HeroDashboardPreview />
                      </div>

                      {/* Scrim radial sutil apenas no centro para destacar o Play */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(ellipse at 50% 50%, rgba(6,6,9,0.52) 0%, rgba(6,6,9,0.18) 46%, rgba(6,6,9,0.06) 100%)',
                        }}
                      />

                      {/* Botão central de Play */}
                      <div className="absolute inset-0 flex items-center justify-center pt-10 sm:pt-4">
                        <button
                          type="button"
                          onClick={() => setIsPlaying(true)}
                          aria-label="Reproduzir demonstração do sistema"
                          className="flex flex-col items-center gap-1.5 rounded-2xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 cursor-pointer"
                        >
                          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#090d16]/75 text-white backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.65)] transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-white/40 group-hover:bg-white/15 sm:h-14 sm:w-14">
                            <Play
                              className="ml-0.5 h-5 w-5 fill-white text-white"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="rounded-full border border-white/12 bg-[#060609]/85 px-2.5 py-0.5 text-[10.5px] font-medium text-zinc-200 backdrop-blur-md transition-colors duration-200 group-hover:text-white">
                            Ver demonstração · 1:42
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  ) : videoSrc ? (
                    <motion.div
                      key="native-video"
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: STUDIO_EASE }}
                      className="relative h-full w-full"
                    >
                      <video
                        src={videoSrc}
                        poster={poster}
                        controls
                        autoPlay
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setIsPlaying(false)}
                        aria-label="Fechar vídeo demonstrativo"
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="interactive-preview"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.24, ease: STUDIO_EASE }}
                      className="relative flex h-full w-full flex-col justify-between overflow-y-auto p-4 text-left sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-semibold text-white">
                            Como a Nexo IA opera no automático
                          </p>
                          <p className="text-[11px] text-zinc-400">
                            Fluxo completo da prospecção até a entrega
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsPlaying(false)}
                          aria-label="Fechar demonstração"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-zinc-200 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="my-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {PREVIEW_STEPS.map((item) => (
                          <div
                            key={item.step}
                            className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
                          >
                            <span className="font-display text-[10px] font-semibold text-sky-300 tabular-nums">
                              {item.step}
                            </span>
                            <h3 className="mt-1 font-display text-xs font-semibold leading-tight text-white">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-zinc-500">
                          Teste interativo liberado em seguida
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            onStartTrial('video_preview');
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 font-display text-xs font-medium text-black transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Testar na prática
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* 6. CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, delay: 0.16, ease: STUDIO_EASE }}
            className="mt-5 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row sm:gap-3"
          >
            <Button
              size="default"
              onClick={() => onStartTrial('hero')}
              className="h-10 w-full px-6 text-sm sm:w-auto"
            >
              Testar na prática
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            <Button
              asChild
              variant="outline"
              size="default"
              className="h-10 w-full px-6 text-sm sm:w-auto"
            >
              <a href="#planos">Ver planos</a>
            </Button>
          </motion.div>

          {/* 7. Micro-copy de redução de atrito */}
          <motion.p
            initial={prefersReducedMotion ? false : { y: 6 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, delay: 0.19, ease: STUDIO_EASE }}
            className="mt-2.5 text-[11.5px] text-zinc-500 sm:text-xs"
          >
            Sem cartão de crédito • Configuração em 2 minutos
          </motion.p>

          {/* 8. Prova social discreta antes das abas inferiores */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 6 }}
            animate={{ y: 0 }}
            transition={{ duration: STUDIO_DURATION, delay: 0.22, ease: STUDIO_EASE }}
            className="flex w-full justify-center"
          >
            <B2BLogoStrip />
          </motion.div>
        </div>
      </BackgroundPaths>
    </section>
  );
}
