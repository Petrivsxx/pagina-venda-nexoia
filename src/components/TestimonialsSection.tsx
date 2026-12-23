import { useReducedMotion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { TESTIMONIALS, type TestimonialItem } from '../lib/config';

const RESULT_BADGES: Record<string, string> = {
  rafael: '4 sites / 1ª semana',
  camila: 'Entrega em minutos',
  lucas: 'ROI no 1º cliente',
};

function Avatar({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-medium text-zinc-200 ring-1 ring-white/15"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Retrato de ${name}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-1 ring-white/15"
    />
  );
}

function TestimonialCard({
  item,
  hiddenFromSr = false,
}: {
  item: TestimonialItem;
  hiddenFromSr?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const badge = RESULT_BADGES[item.id];

  return (
    <article
      aria-hidden={hiddenFromSr}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative flex w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.03] p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.16] sm:w-[340px] md:w-[360px]"
    >
      {/* Spotlight radial discreto no hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, rgba(56,189,248,0.1), rgba(255,255,255,0.03) 40%, transparent 72%)`,
        }}
      />

      {/* Rim light sutil no topo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent transition-opacity duration-300 group-hover:via-white/35"
      />

      {/* Aspas discretas ao fundo */}
      <Quote
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 h-8 w-8 text-white/[0.045] transition-colors duration-300 group-hover:text-white/[0.08]"
      />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="flex items-center gap-1 text-zinc-300"
            aria-label="Avaliação 5 de 5 estrelas"
          >
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className="h-3.5 w-3.5 fill-zinc-300 text-zinc-300"
                aria-hidden="true"
              />
            ))}
          </div>

          {badge && (
            <span className="rounded-full border border-white/[0.09] bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-zinc-300 whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-200">
          “{item.quote}”
        </p>
      </div>

      <div className="relative z-10 mt-5 flex items-center gap-3">
        <Avatar name={item.name} src={item.avatar} />
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-white">
            {item.name}
          </p>
          <p className="truncate text-xs text-zinc-400">{item.role}</p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  // Repete os 3 depoimentos para garantir um loop infinito suave sem cortes em telas largas
  const loopedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="depoimentos"
      aria-label="Depoimentos de clientes"
      className="relative scroll-mt-20 overflow-hidden py-10 md:py-14"
    >
      {/* Mobile: carrossel horizontal rolável com snap-x */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 sm:px-8 md:hidden">
        {TESTIMONIALS.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>

      {/* Desktop: carrossel infinito animado com pausa no hover e fade lateral */}
      <div
        className="nexo-marquee-mask mx-auto hidden max-w-6xl overflow-hidden md:block"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div className="nexo-marquee-track flex w-max items-stretch gap-5 pr-5">
          {loopedTestimonials.map((item, idx) => (
            <TestimonialCard
              key={`${item.id}-${idx}`}
              item={item}
              hiddenFromSr={idx >= TESTIMONIALS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
