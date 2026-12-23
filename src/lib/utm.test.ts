import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCheckoutUrl, mergeUtmParams, parseUtmParams } from './utm';

test('parseUtmParams extracts only supported UTM keys and trims whitespace', () => {
  const result = parseUtmParams(
    '?utm_source=meta&utm_campaign=%20nexo_lancamento%20&fbclid=12345&foo=bar&utm_term=saas'
  );

  assert.deepEqual(result, {
    utm_source: 'meta',
    utm_campaign: 'nexo_lancamento',
    utm_term: 'saas',
  });
});

test('mergeUtmParams lets incoming URL parameters override stored ones', () => {
  const merged = mergeUtmParams(
    { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'antiga' },
    { utm_source: 'instagram', utm_content: 'video_1' }
  );

  assert.deepEqual(merged, {
    utm_source: 'instagram',
    utm_medium: 'cpc',
    utm_campaign: 'antiga',
    utm_content: 'video_1',
  });
});

test('buildCheckoutUrl appends UTMs preserving existing Cakto params and hash', () => {
  const url = buildCheckoutUrl('https://pay.cakto.com.br/nexo-ia-anual?ref=lp#checkout', {
    utm_source: 'meta',
    utm_medium: 'paid_social',
    utm_campaign: 'nexo_2026',
  });

  const parsed = new URL(url);
  assert.equal(parsed.origin, 'https://pay.cakto.com.br');
  assert.equal(parsed.pathname, '/nexo-ia-anual');
  assert.equal(parsed.searchParams.get('ref'), 'lp');
  assert.equal(parsed.searchParams.get('utm_source'), 'meta');
  assert.equal(parsed.searchParams.get('utm_medium'), 'paid_social');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'nexo_2026');
  assert.equal(parsed.hash, '#checkout');
});

test('buildCheckoutUrl leaves invalid URLs untouched', () => {
  assert.equal(buildCheckoutUrl('not-a-valid-url', { utm_source: 'meta' }), 'not-a-valid-url');
});
