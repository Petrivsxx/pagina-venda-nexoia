import NumberFlow from '@number-flow/react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import type { PlanConfig } from '../../lib/config';
import {
  STUDIO_DURATION,
  STUDIO_EASE,
  STUDIO_SPRING,
  STUDIO_VIEWPORT,
} from '../../lib/motion';
import { cn } from '../../lib/utils';
import { Button } from './button';

export type BillingCycle = 'mensal' | 'anual';

interface PricingSectionProps {
  plans: PlanConfig[];
  getCheckoutUrl: (plan: PlanConfig) => string;
  onSelectCheckout: (plan: PlanConfig) => void;
  title?: string;
  subtitle?: string;
}

export function PricingSection({
  plans,
  getCheckoutUrl,
  onSelectCheckout,
  title = 'Escolha seu plano.',
  subtitle = 'Acesso imediato. Cancele quando quiser.',
}: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('anual');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="planos"
      aria-labelledby="planos-titulo"
      className="relative isolate scroll-mt-20 overflow-hidden px-5 py-16 sm:px-8 md:py-24"
    >
      {/* Iluminação ambiente radial sutil atrás dos Planos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56,189,248,0.09) 0%, rgba(129,140,248,0.04) 40%, rgba(6,6,9,0) 72%)',
        }}
      />

      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STUDIO_VIEWPORT}
          transition={{ duration: STUDIO_DURATION, ease: STUDIO_EASE }}
          className="text-center"
        >
          <h2
            id="planos-titulo"
            className="font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[34px] md:text-[38px]"
          >
            {title}
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm text-zinc-400 md:text-[15px]">
            {subtitle}
          </p>

          {/* Toggle deslizante Mensal / Anual */}
          <div className="mt-7 flex justify-center">
            <div
              role="radiogroup"
              aria-label="Ciclo de cobrança"
              className="relative isolate inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
            >
              {(['mensal', 'anual'] as const).map((option) => {
                const isActive = billing === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setBilling(option)}
                    className={cn(
                      'relative z-10 flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
                      isActive ? 'text-black' : 'text-zinc-400 hover:text-zinc-200'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pricing-billing-pill"
                        transition={prefersReducedMotion ? { duration: 0 } : STUDIO_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-white"
                      />
                    )}
                    <span className="capitalize">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {plans.map((plan, index) => {
            const isHighlighted = billing === plan.id;
            const isAnnualCard = plan.id === 'anual';
            const displayPrice =
              isAnnualCard && billing === 'mensal'
                ? plan.monthlyEquivalent
                : plan.billingTotal;
            const displayInterval =
              isAnnualCard && billing === 'mensal'
                ? '/mês'
                : plan.billingIntervalLabel;
            const displayDescription =
              isAnnualCard && billing === 'mensal'
                ? 'No plano anual de R$ 297,00/ano.'
                : plan.description;

            return (
              <motion.article
                key={plan.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={STUDIO_VIEWPORT}
                transition={{
                  duration: STUDIO_DURATION,
                  delay: index * 0.06,
                  ease: STUDIO_EASE,
                }}
                className={cn(
                  'relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 sm:p-7',
                  isHighlighted
                    ? 'border-sky-400/45 bg-white/[0.065] md:scale-[1.015]'
                    : 'border-white/[0.07] bg-white/[0.02] opacity-80 hover:border-white/[0.16] hover:opacity-100'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-x-6 top-0 h-px transition-opacity duration-300',
                    isHighlighted
                      ? 'bg-gradient-to-r from-transparent via-sky-300/65 to-transparent opacity-100'
                      : 'bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60'
                  )}
                />
                <div>
                  <div className="flex min-h-[26px] flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-full border border-sky-300/30 bg-sky-400/12 px-2.5 py-0.5 font-display text-[10px] font-medium text-sky-200 whitespace-nowrap shrink-0">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-display text-base font-medium text-zinc-400">R$</span>
                    <NumberFlow
                      value={displayPrice}
                      locales="pt-BR"
                      format={{
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }}
                      className="font-display text-[38px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums"
                    />
                    <span className="text-xs text-zinc-400">{displayInterval}</span>
                  </div>

                  <p className="mt-2.5 text-xs text-zinc-400 sm:text-sm">{displayDescription}</p>

                  <div className="my-6 h-px w-full bg-white/[0.06]" />

                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  variant={isHighlighted ? 'default' : 'outline'}
                  size="default"
                  className="mt-8 h-10 w-full text-sm"
                >
                  <a
                    href={getCheckoutUrl(plan)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSelectCheckout(plan)}
                    data-plan={plan.id}
                  >
                    {plan.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
