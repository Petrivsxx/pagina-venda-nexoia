import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, WHATSAPP_SUPPORT_URL } from '../lib/config';
import { STUDIO_DURATION, STUDIO_EASE, STUDIO_VIEWPORT } from '../lib/motion';
import { cn } from '../lib/utils';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="relative scroll-mt-20 px-5 pb-14 pt-16 sm:px-8 md:pb-20 md:pt-24"
    >
      <div className="mx-auto max-w-2xl">
        <motion.h2
          id="faq-titulo"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={STUDIO_VIEWPORT}
          transition={{ duration: STUDIO_DURATION, ease: STUDIO_EASE }}
          className="font-display text-center text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[34px] md:text-[38px]"
        >
          Dúvidas rápidas
        </motion.h2>

        <div className="mt-9 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-zinc-100 transition-colors hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm sm:text-[15px]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isOpen && 'rotate-180 text-white'
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${item.id}`}
                      initial={
                        prefersReducedMotion ? false : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: STUDIO_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-[15px] leading-relaxed text-zinc-400">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={WHATSAPP_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-5 py-2.5 text-sm text-zinc-300 transition-colors duration-200 hover:border-white/[0.18] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Rodapé discreto */}
      <footer className="mx-auto mt-16 max-w-5xl border-t border-white/[0.06] pt-7 pb-16 md:pb-7">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
          <span className="font-display text-sm font-semibold tracking-[-0.02em] text-zinc-200">
            Nexo IA
          </span>
          <div className="flex items-center gap-6">
            <a href="#recursos" className="transition-colors hover:text-zinc-300">
              Recursos
            </a>
            <a href="#planos" className="transition-colors hover:text-zinc-300">
              Planos
            </a>
            <a href="#faq" className="transition-colors hover:text-zinc-300">
              FAQ
            </a>
          </div>
          <span>© {new Date().getFullYear()} Nexo IA</span>
        </div>
      </footer>
    </section>
  );
}
