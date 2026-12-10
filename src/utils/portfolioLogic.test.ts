import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPETENCY_CARDS,
  EXPERIENCE_ROLES,
  PROFILE,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  filterCompetencies,
  filterExperienceDeliverables,
  getVisibleDeliverables,
  validateContactForm,
} from './portfolioLogic';

test('filterCompetencies returns all cards for "all" and filters accurately by domain', () => {
  const all = filterCompetencies(COMPETENCY_CARDS, 'all');
  assert.equal(all.length, COMPETENCY_CARDS.length);

  const networking = filterCompetencies(COMPETENCY_CARDS, 'networking');
  assert.equal(networking.length, 2);
  assert.ok(networking.every((c) => c.domain === 'networking'));

  const support = filterCompetencies(COMPETENCY_CARDS, 'support');
  assert.equal(support.length, 2);
  assert.ok(support.every((c) => c.domain === 'support'));

  const documentation = filterCompetencies(COMPETENCY_CARDS, 'documentation');
  assert.equal(documentation.length, 2);
  assert.ok(documentation.every((c) => c.domain === 'documentation'));
});

test('filterExperienceDeliverables and getVisibleDeliverables handle expansion and domain filters', () => {
  const betopia = EXPERIENCE_ROLES[0];
  assert.equal(betopia.deliverables.length, 10);

  const collapsed = getVisibleDeliverables(betopia.deliverables, 'all', false, 4);
  assert.equal(collapsed.length, 4);

  const expanded = getVisibleDeliverables(betopia.deliverables, 'all', true, 4);
  assert.equal(expanded.length, 10);

  const networkingOnly = filterExperienceDeliverables(betopia.deliverables, 'networking');
  assert.ok(networkingOnly.length > 0 && networkingOnly.length < 10);
  assert.ok(networkingOnly.every((d) => d.domains.includes('networking')));
});

test('validateContactForm rejects invalid inputs and accepts complete inquiries', () => {
  const invalidResult = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.subject);
  assert.ok(invalidResult.errors.message);

  const validResult = validateContactForm({
    name: 'Tariqul Islam',
    email: 'tariqul@company.com',
    subject: 'Network Engineer Opportunity',
    message: 'We would like to schedule an interview regarding corporate LAN/WAN operations.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoHref creates properly encoded mailto URI for Shazid', () => {
  const href = buildMailtoHref(PROFILE.email, {
    name: 'Nadia Rahman',
    email: 'nadia@example.com',
    subject: 'IT Support Lead Role',
    message: 'Let us discuss an enterprise IT role in Dhaka.',
  });

  assert.ok(href.startsWith(`mailto:${PROFILE.email}?`));
  assert.ok(href.includes('subject=IT+Support+Lead+Role'));
  assert.ok(href.includes('Nadia+Rahman'));
});
