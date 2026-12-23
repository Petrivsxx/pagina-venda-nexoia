import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STUDIO_EASE } from '../lib/motion';
import { Button } from './ui/button';

interface StickyMobileCtaProps {
  hidden?: boolean;
  onStartTrial: (source: string) => void;
}

export function StickyMobileCta({
  hidden = false,
  onStartTrial,
}: StickyMobileCtaProps) {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shouldShow = visible && !hidden;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={prefersReducedMotion ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.32, ease: STUDIO_EASE }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.08] bg-[#060609]/80 px-4 py-2.5 backdrop-blur-xl md:hidden"
        >
          <Button
            onClick={() => onStartTrial('sticky_mobile')}
            className="h-10 w-full text-sm"
          >
            Testar na prática
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
