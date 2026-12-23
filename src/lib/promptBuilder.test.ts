import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProjectBlueprint,
  getSimulatedLeads,
  validateLocation,
  validateNiche,
} from './promptBuilder';

test('validateNiche rejects empty or too-short values', () => {
  assert.equal(validateNiche('').valid, false);
  assert.equal(validateNiche('  a ').valid, false);
  assert.equal(validateNiche('Odontologia').valid, true);
});

test('validateLocation rejects empty or too-short values', () => {
  assert.equal(validateLocation('').valid, false);
  assert.equal(validateLocation('SP').valid, false);
  assert.equal(validateLocation('Curitiba, PR').valid, true);
});

test('buildProjectBlueprint builds tailored Site prompt deterministically', () => {
  const first = buildProjectBlueprint({
    type: 'site',
    niche: 'Clínica odontológica',
    location: 'Curitiba, PR',
  });
  const second = buildProjectBlueprint({
    type: 'site',
    niche: '  Clínica   odontológica ',
    location: 'Curitiba, PR',
  });

  assert.equal(first.title, 'Clínica odontológica · Curitiba, PR');
  assert.equal(first.typeLabel, 'Site de conversão');
  assert.equal(first.estimatedOpportunities, second.estimatedOpportunities);
  assert.ok(first.prompt.includes('Clínica odontológica'));
  assert.ok(first.prompt.includes('Curitiba, PR'));
  assert.ok(first.prompt.includes('WhatsApp'));
  assert.ok(first.outreachMessage.includes('Clínica odontológica'));
  assert.ok(first.outreachMessage.includes('Curitiba, PR'));
});

test('buildProjectBlueprint builds tailored App prompt and throws on invalid input', () => {
  const blueprint = buildProjectBlueprint({
    type: 'app',
    niche: 'Barbearia',
    location: 'Londrina, PR',
  });

  assert.equal(blueprint.typeLabel, 'App web interativo');
  assert.ok(blueprint.prompt.includes('aplicativo web'));
  assert.ok(blueprint.outreachMessage.includes('aplicativo de agendamento'));
  assert.ok(blueprint.outreachMessage.includes('Londrina, PR'));
  assert.throws(() =>
    buildProjectBlueprint({ type: 'app', niche: '', location: 'Londrina, PR' })
  );
});

test('getSimulatedLeads returns deterministic local leads with valid statuses', () => {
  const a = getSimulatedLeads('Barbearia', 'Londrina, PR');
  const b = getSimulatedLeads('  Barbearia ', 'Londrina, PR');

  assert.equal(a.length, 3);
  assert.deepEqual(a, b);
  for (const lead of a) {
    assert.ok(lead.name.length > 3);
    assert.ok(lead.status === 'Sem site' || lead.status === 'Site antigo');
    assert.ok(lead.district.includes('Londrina'));
  }
});

test('buildProjectBlueprint supports goals, variations, and 3 WhatsApp scripts', () => {
  const v0 = buildProjectBlueprint({
    type: 'site',
    niche: 'Estética',
    location: 'São Paulo, SP',
    goal: 'orcamento',
    variation: 0,
    companyName: 'Studio Aura',
    leadStatus: 'Sem site',
  });
  const v1 = buildProjectBlueprint({
    type: 'site',
    niche: 'Estética',
    location: 'São Paulo, SP',
    goal: 'orcamento',
    variation: 1,
    companyName: 'Studio Aura',
    leadStatus: 'Sem site',
  });

  assert.equal(v0.goalLabel, 'Orçamento');
  assert.equal(v0.whatsappScripts.length, 3);
  assert.ok(v0.services.length === 3);
  assert.ok(v0.faq.length >= 2);
  assert.equal(v0.withoutSiteCount + v0.outdatedSiteCount, v0.estimatedOpportunities);
  assert.notEqual(v0.headline, v1.headline);
});
