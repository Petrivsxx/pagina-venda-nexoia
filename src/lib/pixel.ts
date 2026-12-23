declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export type MetaPixelEventName = 'ViewContent' | 'Lead' | 'InitiateCheckout';

interface MetaPixelPayload {
  content_name?: string;
  content_category?: string;
  currency?: string;
  value?: number;
}

/**
 * Dispara eventos do Meta Pixel de forma segura caso `window.fbq` esteja carregado.
 * Para ativar em produção, descomente o snippet base no `index.html`.
 */
function dispatchPixelEvent(eventName: MetaPixelEventName, payload?: MetaPixelPayload): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }

  if (payload) {
    window.fbq('track', eventName, payload);
  } else {
    window.fbq('track', eventName);
  }
}

export function trackViewContent(sectionName: string): void {
  // fbq('track', 'ViewContent', { content_name: sectionName });
  dispatchPixelEvent('ViewContent', {
    content_name: sectionName,
    content_category: 'saas_landing',
  });
}

export function trackLead(source: string): void {
  // fbq('track', 'Lead', { content_name: source });
  dispatchPixelEvent('Lead', {
    content_name: source,
    content_category: 'teste_gratis',
  });
}

export function trackInitiateCheckout(planName: string, value: number): void {
  // fbq('track', 'InitiateCheckout', { content_name: planName, value, currency: 'BRL' });
  dispatchPixelEvent('InitiateCheckout', {
    content_name: planName,
    currency: 'BRL',
    value,
  });
}
