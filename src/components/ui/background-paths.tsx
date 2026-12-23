import { motion, useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';

interface FloatingPathsProps {
  position: number;
}

function FloatingPaths({ position }: FloatingPathsProps) {
  const prefersReducedMotion = useReducedMotion();

  const paths = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 11 * position} -${189 + i * 9}C-${
          380 - i * 11 * position
        } -${189 + i * 9} -${312 - i * 11 * position} ${216 - i * 9} ${
          152 - i * 11 * position
        } ${343 - i * 9}C${616 - i * 11 * position} ${470 - i * 9} ${
          684 - i * 11 * position
        } ${875 - i * 9} ${684 - i * 11 * position} ${875 - i * 9}`,
        width: 0.55 + i * 0.032,
        strokeOpacity: 0.065 + (i % 6) * 0.025,
      })),
    [position]
  );

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      initial={false}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              y: [0, position * -10, 0],
              opacity: [0.85, 1, 0.85],
            }
      }
      transition={{
        duration: 18 + (position > 0 ? 0 : 4),
        repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY,
        ease: 'easeInOut',
      }}
    >
      <svg
        className="h-full w-full text-zinc-200"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {paths.map((path) => (
          <path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={path.strokeOpacity}
          />
        ))}
      </svg>
    </motion.div>
  );
}

interface BackgroundPathsProps {
  children: React.ReactNode;
}

export function BackgroundPaths({ children }: BackgroundPathsProps) {
  return (
    <div className="relative isolate flex w-full flex-col items-center justify-center overflow-hidden bg-[#060609]">
      {/* Camada de fundo isolada para não interferir na pintura do conteúdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Iluminação ambiente radial sutil atrás da Hero */}
        <div
          className="absolute left-1/2 top-0 h-[560px] w-[1120px] -translate-x-1/2 -translate-y-[42%] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56,189,248,0.13) 0%, rgba(129,140,248,0.06) 36%, rgba(6,6,9,0) 70%)',
          }}
        />
        <div
          className="absolute left-1/2 top-24 h-[380px] w-[760px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 0%, rgba(6,6,9,0) 68%)',
          }}
        />

        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />

        {/* Vinheta suave nas bordas para máxima legibilidade do H1 */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060609]/10 via-transparent to-[#060609]" />
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
