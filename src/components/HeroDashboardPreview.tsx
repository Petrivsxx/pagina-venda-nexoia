import {
  BarChart3,
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

const CHART_POINTS = [
  { x: 0, y: 86, day: 'Seg' },
  { x: 46, y: 74, day: 'Ter' },
  { x: 92, y: 78, day: 'Qua' },
  { x: 138, y: 54, day: 'Qui' },
  { x: 184, y: 42, day: 'Sex' },
  { x: 230, y: 28, day: 'Sáb' },
  { x: 276, y: 12, day: 'Dom' },
] as const;

const LINE_PATH = CHART_POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
const AREA_PATH = `${LINE_PATH} L276,102 L0,102 Z`;

const QUALIFIED_LEADS = [
  {
    initials: 'CO',
    name: 'Clínica Odonto Prime',
    message: 'Respondeu no WhatsApp',
    status: 'Qualificado',
    statusTone: 'text-emerald-300',
  },
  {
    initials: 'BI',
    name: 'Belo Imóveis Centro',
    message: 'Follow-up enviado · Auto',
    status: 'Enviada',
    statusTone: 'text-sky-300',
  },
  {
    initials: 'SA',
    name: 'Studio Aura Estética',
    message: 'Reunião confirmada 15h',
    status: 'Agendado',
    statusTone: 'text-zinc-200',
  },
] as const;

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Visão geral', active: true },
  { icon: Users, label: 'Leads', active: false },
  { icon: MessageSquare, label: 'Mensagens', active: false },
  { icon: Zap, label: 'Automações', active: false },
  { icon: BarChart3, label: 'Conversão', active: false },
] as const;

export function HeroDashboardPreview() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full select-none bg-[#0a0d14] text-left"
    >
      {/* Sidebar compacta */}
      <aside className="hidden w-[138px] shrink-0 flex-col border-r border-white/[0.06] bg-white/[0.015] p-2.5 sm:flex">
        <div className="mb-3 flex items-center gap-2 px-2 py-1">
          <span className="flex h-4 w-4 items-center justify-center rounded-md bg-white text-[9px] font-bold text-black">
            N
          </span>
          <span className="font-display text-[11px] font-semibold text-zinc-200">
            Nexo CRM
          </span>
        </div>

        <div className="space-y-0.5">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={
                  item.active
                    ? 'flex items-center gap-2 rounded-lg bg-white/[0.08] px-2 py-1.5 text-[10.5px] font-medium text-white'
                    : 'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10.5px] text-zinc-500'
                }
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-auto rounded-lg border border-white/[0.06] bg-white/[0.025] p-2">
          <p className="text-[9px] text-zinc-500">Cadência ativa</p>
          <p className="mt-0.5 font-display text-[11px] font-semibold text-emerald-300 tabular-nums">
            14 fluxos
          </p>
        </div>
      </aside>

      {/* Painel principal */}
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3 sm:p-3.5">
        {/* Linha superior de KPIs */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
            <p className="truncate text-[9px] text-zinc-500">
              <span className="sm:hidden">Leads</span>
              <span className="hidden sm:inline">Leads qualificados</span>
            </p>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="font-display text-sm font-semibold text-white tabular-nums sm:text-[15px]">
                148
              </span>
              <span className="text-[9px] font-medium text-emerald-400 tabular-nums">
                +38%
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
            <p className="truncate text-[9px] text-zinc-500">
              <span className="sm:hidden">Mensagens</span>
              <span className="hidden sm:inline">Mensagens auto</span>
            </p>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="font-display text-sm font-semibold text-white tabular-nums sm:text-[15px]">
                412
              </span>
              <span className="hidden text-[9px] font-medium text-sky-300 sm:inline">
                ativas
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
            <p className="truncate text-[9px] text-zinc-500">
              <span className="sm:hidden">Conversão</span>
              <span className="hidden sm:inline">Taxa de conversão</span>
            </p>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="font-display text-sm font-semibold text-white tabular-nums sm:text-[15px]">
                18,4%
              </span>
              <span className="hidden text-[9px] font-medium text-emerald-400 tabular-nums sm:inline">
                +6,2%
              </span>
            </div>
          </div>
        </div>

        {/* Gráfico + Fila de leads */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 md:grid-cols-12">
          {/* Gráfico de conversão subindo */}
          <div className="flex min-h-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 md:col-span-7">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-[10.5px] font-semibold leading-tight text-zinc-200">
                  Conversão de vendas
                </p>
                <p className="text-[9px] text-zinc-500">Últimos 7 dias</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[9.5px] font-medium text-emerald-300 tabular-nums">
                <TrendingUp className="h-3 w-3" />
                +64%
              </span>
            </div>

            <div className="relative mt-4 flex min-h-0 flex-1 flex-col justify-end sm:mt-2">
              <svg
                viewBox="-6 0 292 108"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="nexo-hero-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(56,189,248,0.30)" />
                    <stop offset="100%" stopColor="rgba(56,189,248,0.0)" />
                  </linearGradient>
                </defs>

                {[22, 48, 74, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="276"
                    y1={y}
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                ))}

                <path d={AREA_PATH} fill="url(#nexo-hero-area)" />
                <path
                  d={LINE_PATH}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <circle cx="276" cy="12" r="6" fill="rgba(56,189,248,0.22)" />
                <circle cx="276" cy="12" r="3" fill="#e0f2fe" />
              </svg>

              <div className="mt-1 flex items-center justify-between text-[8.5px] text-zinc-500">
                {CHART_POINTS.map((p) => (
                  <span key={p.day}>{p.day}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Lista de leads qualificados & mensagens */}
          <div className="hidden min-h-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 md:col-span-5 md:flex">
            <div className="mb-1.5 flex items-center justify-between">
              <p className="font-display text-[10.5px] font-semibold text-zinc-200">
                Atividade recente
              </p>
              <span className="text-[9px] text-zinc-500">Automático</span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-1.5">
              {QUALIFIED_LEADS.map((lead) => (
                <div
                  key={lead.name}
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.05] bg-white/[0.025] px-2 py-1.5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.07] font-display text-[9px] font-semibold text-zinc-200">
                      {lead.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-[10px] font-medium text-zinc-100">
                        {lead.name}
                      </p>
                      <p className="truncate text-[8.5px] text-zinc-500">
                        {lead.message}
                      </p>
                    </div>
                  </div>
                  <span className={`shrink-0 text-[9px] font-medium ${lead.statusTone}`}>
                    {lead.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
