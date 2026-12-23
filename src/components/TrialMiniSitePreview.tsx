import { Check, ChevronDown, MapPin, MessageCircle, Star } from 'lucide-react';
import {
  extractCityName,
  type GeneratedBlueprint,
  type ProjectType,
  type SimulatedLead,
} from '../lib/promptBuilder';
import { cn } from '../lib/utils';

export type ViewportMode = 'desktop' | 'mobile';

interface TrialMiniSitePreviewProps {
  projectType: ProjectType;
  niche: string;
  location: string;
  lead: SimulatedLead | undefined;
  viewport: ViewportMode;
  blueprint: GeneratedBlueprint;
}

export function TrialMiniSitePreview({
  projectType,
  niche,
  location,
  lead,
  viewport,
  blueprint,
}: TrialMiniSitePreviewProps) {
  const isSite = projectType === 'site';
  const isMobileFrame = viewport === 'mobile';
  const brandName = lead?.name ?? `${niche} Prime`;
  const domainSlug =
    brandName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '') || 'nexo';
  const cityOnly = extractCityName(location);
  const districtLabel = lead?.district ?? `Centro · ${cityOnly}`;
  const rating = lead?.rating ?? '4,8';
  const reviewsCount = lead?.reviewsCount ?? 86;

  return (
    <div className="flex h-full w-full items-start justify-center overflow-y-auto p-4 sm:p-5">
      <div
        className={cn(
          'w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e14] transition-all duration-300',
          isMobileFrame
            ? 'max-w-[324px] rounded-[28px] border-white/15'
            : 'max-w-3xl'
        )}
      >
        {/* Browser / Device chrome */}
        <div className="flex h-8 items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </div>
          <span className="truncate px-2 text-[10px] text-zinc-400">
            {isSite ? `${domainSlug}.com.br` : `app.${domainSlug}.com.br`}
          </span>
          <span className="text-[9px] text-zinc-500 tabular-nums">
            {isMobileFrame ? '390px' : '1280px'}
          </span>
        </div>

        {/* Full mini site / app content */}
        <div className={cn('space-y-4', isMobileFrame ? 'p-4' : 'p-5 sm:p-6')}>
          {/* 1. Header */}
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
            <div className="min-w-0">
              <span className="block truncate font-display text-sm font-semibold tracking-[-0.02em] text-white">
                {brandName}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-zinc-500">
                <MapPin className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{districtLabel}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              {!isMobileFrame && (
                <div className="hidden items-center gap-3 text-[10px] text-zinc-400 sm:flex">
                  <span>Serviços</span>
                  <span>Avaliações</span>
                  <span>FAQ</span>
                </div>
              )}
              <span className="rounded-full bg-white px-2.5 py-1 font-display text-[10px] font-medium text-black whitespace-nowrap shrink-0">
                {isSite ? 'WhatsApp' : 'Entrar'}
              </span>
            </div>
          </div>

          {/* 2. Hero */}
          <div className="rounded-xl border border-white/[0.08] bg-[#101622] p-4 sm:p-5">
            <span className="text-[10px] font-medium text-sky-300">
              {blueprint.goalLabel} · {location}
            </span>
            <h4
              className={cn(
                'mt-1.5 font-display font-semibold leading-[1.12] tracking-[-0.025em] text-white',
                isMobileFrame ? 'text-lg' : 'text-xl sm:text-[22px]'
              )}
            >
              {blueprint.headline}
            </h4>
            <p className="mt-1.5 max-w-lg text-[11px] leading-relaxed text-zinc-400">
              {blueprint.subheadline}
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-display text-[10.5px] font-medium text-black">
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                {blueprint.ctaLabel}
              </span>
              {!isMobileFrame && (
                <span className="rounded-full border border-white/12 px-3 py-1.5 font-display text-[10.5px] text-zinc-300">
                  Ver preços
                </span>
              )}
            </div>
          </div>

          {/* 3. Prova social */}
          <div
            className={cn(
              'flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 sm:flex-row sm:items-center sm:justify-between',
              isMobileFrame && 'sm:flex-col sm:items-start'
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-0.5 text-amber-300"
                aria-label={`Nota ${rating}`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3 w-3 fill-amber-300 text-amber-300"
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span className="font-display text-xs font-semibold text-white tabular-nums">
                {rating}
              </span>
              <span className="text-[10.5px] text-zinc-500 tabular-nums">
                ({reviewsCount} avaliações em {cityOnly})
              </span>
            </div>
            <p className="text-[10.5px] italic text-zinc-400">
              “Atendimento rápido e super profissional na {brandName}.”
            </p>
          </div>

          {/* 4. Serviços e preços */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <h5 className="font-display text-xs font-semibold text-white">
                {isSite ? 'Serviços e preços' : 'Fluxos e planos'}
              </h5>
              <span className="text-[10px] text-zinc-500">Atualizado para {cityOnly}</span>
            </div>
            <div
              className={cn(
                'grid gap-2.5',
                isMobileFrame ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
              )}
            >
              {blueprint.services.map((service) => (
                <div
                  key={service.name}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                >
                  <div>
                    <p className="font-display text-xs font-semibold text-zinc-100">
                      {service.name}
                    </p>
                    <p className="mt-1 text-[10px] leading-snug text-zinc-400">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.06] pt-2">
                    <span className="font-display text-[11px] font-semibold text-sky-300 tabular-nums">
                      {service.price}
                    </span>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. FAQ curto */}
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
            <h5 className="mb-2 font-display text-xs font-semibold text-white">
              Dúvidas frequentes
            </h5>
            <div className="divide-y divide-white/[0.06]">
              {blueprint.faq.map((item) => (
                <div key={item.question} className="py-2 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-[11px] font-medium text-zinc-200">
                      {item.question}
                    </p>
                    <ChevronDown className="h-3 w-3 shrink-0 text-zinc-500" aria-hidden="true" />
                  </div>
                  <p className="mt-0.5 text-[10px] leading-relaxed text-zinc-400">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 6. CTA final de WhatsApp */}
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xs font-semibold text-white">
                Pronto para falar com a {brandName}?
              </p>
              <p className="text-[10px] text-zinc-400">
                Resposta rápida pelo WhatsApp · {districtLabel}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-display text-[10.5px] font-medium text-black whitespace-nowrap">
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              Chamar no WhatsApp
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
