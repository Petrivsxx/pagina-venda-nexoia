import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';

interface NavbarProps {
  onStartTrial: (source: string) => void;
}

const NAV_LINKS = [
  { href: '#recursos', label: 'Recursos' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#planos', label: 'Planos' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function Navbar({ onStartTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        scrolled
          ? 'border-b border-white/[0.06] bg-[#060609]/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent backdrop-blur-none'
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#topo"
          className="font-display text-base font-semibold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm"
        >
          Nexo IA
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          size="sm"
          onClick={() => onStartTrial('navbar')}
          className="h-8 px-4 text-xs sm:h-9 sm:px-4"
        >
          Testar na prática
        </Button>
      </div>
    </header>
  );
}
