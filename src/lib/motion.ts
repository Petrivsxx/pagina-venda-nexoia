/**
 * Curva e tempos padronizados de animação suave para toda a aplicação.
 */
export const STUDIO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const STUDIO_DURATION = 0.55;
export const STUDIO_VIEWPORT = { once: true, amount: 'some' as const };

/**
 * Mola elástica curta para indicadores deslizantes (layoutId) em tabs e toggles.
 */
export const STUDIO_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.65,
};
