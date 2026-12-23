const MARQUEE_NICHES = [
  'Clínicas',
  'Barbearias',
  'Imobiliárias',
  'Estética',
  'Restaurantes',
  'Advocacia',
  'Academias',
  'Pet Shops',
  'Odontologia',
  'Arquitetura',
  'Delivery',
  'Consultórios',
] as const;

export function NicheMarquee() {
  const repeated = [...MARQUEE_NICHES, ...MARQUEE_NICHES];

  return (
    <section
      aria-label="Nichos atendidos pela Nexo IA"
      className="relative overflow-hidden py-8 md:py-10"
    >
      <div
        className="nexo-marquee-mask mx-auto max-w-6xl overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        <div className="nexo-marquee-track flex w-max items-center gap-3">
          {repeated.map((niche, idx) => (
            <span
              key={`${niche}-${idx}`}
              aria-hidden={idx >= MARQUEE_NICHES.length}
              className="rounded-full border border-white/[0.07] bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-400 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/[0.16] hover:text-zinc-200"
            >
              {niche}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
