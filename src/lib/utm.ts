export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = 'nexo_ia_utm_params';

function sanitizeValue(value: string): string {
  return value.trim().slice(0, 200);
}

/**
 * Extrai apenas os parâmetros UTM permitidos de uma query string.
 */
export function parseUtmParams(search: string): UtmParams {
  const normalized = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(normalized);
  const extracted: UtmParams = {};

  for (const key of UTM_KEYS) {
    const raw = params.get(key);
    if (raw) {
      const cleaned = sanitizeValue(raw);
      if (cleaned) {
        extracted[key] = cleaned;
      }
    }
  }

  return extracted;
}

/**
 * Mescla UTMs existentes com novos, dando prioridade aos parâmetros da URL atual.
 */
export function mergeUtmParams(stored: UtmParams, incoming: UtmParams): UtmParams {
  const merged: UtmParams = { ...stored };

  for (const key of UTM_KEYS) {
    const value = incoming[key];
    if (value && value.trim()) {
      merged[key] = sanitizeValue(value);
    }
  }

  return merged;
}

/**
 * Captura e persiste os parâmetros UTM da URL atual em sessionStorage.
 */
export function captureCurrentUtms(): UtmParams {
  if (typeof window === 'undefined') {
    return {};
  }

  let stored: UtmParams = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === 'object') {
        for (const key of UTM_KEYS) {
          const val = (parsed as Record<string, unknown>)[key];
          if (typeof val === 'string' && val.trim()) {
            stored[key] = sanitizeValue(val);
          }
        }
      }
    }
  } catch {
    stored = {};
  }

  const incoming = parseUtmParams(window.location.search);
  const merged = mergeUtmParams(stored, incoming);

  if (Object.keys(merged).length > 0) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignora erro caso sessionStorage não esteja disponível (ex: modo privado restrito)
    }
  }

  return merged;
}

/**
 * Anexa todos os parâmetros UTM capturados ao link de checkout da Cakto,
 * preservando query params existentes e eventual hash.
 */
export function buildCheckoutUrl(baseUrl: string, utms: UtmParams): string {
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return baseUrl;
  }

  for (const key of UTM_KEYS) {
    const value = utms[key];
    if (value && value.trim()) {
      url.searchParams.set(key, sanitizeValue(value));
    }
  }

  return url.toString();
}
