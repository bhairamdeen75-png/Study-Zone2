import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeRouteFromHash,
  getRouteMeta,
  validateSupportForm,
  buildSupportMailtoHref,
  shouldShowDownloadPopup,
  computeHeroStage,
} from './universeLogic';

test('normalizeRouteFromHash handles empty, valid, nested, and invalid hashes', () => {
  assert.equal(normalizeRouteFromHash(''), '/');
  assert.equal(normalizeRouteFromHash('#/'), '/');
  assert.equal(normalizeRouteFromHash('#/study-zone'), '/study-zone');
  assert.equal(normalizeRouteFromHash('#kush-ai/'), '/kush-ai');
  assert.equal(normalizeRouteFromHash('#/KUSH-AI-STUDIO?ref=hero'), '/kush-ai-studio');
  assert.equal(normalizeRouteFromHash('#/nonexistent-page'), '/');
});

test('getRouteMeta returns unique descriptive titles and descriptions', () => {
  const home = getRouteMeta('/');
  const sz = getRouteMeta('/study-zone');
  const support = getRouteMeta('/support');

  assert.match(home.title, /TEAMVB/);
  assert.notEqual(home.title, sz.title);
  assert.notEqual(home.description, support.description);
  assert.ok(sz.description.length >= 60);
});

test('validateSupportForm catches missing and malformed fields', () => {
  const emptyErrors = validateSupportForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const validErrors = validateSupportForm({
    name: 'Aarav',
    email: 'aarav@example.com',
    subject: 'PDF reader issue',
    message: 'When I open a downloaded board paper PDF, it shows a blank page.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildSupportMailtoHref encodes recipient, subject, and body safely', () => {
  const href = buildSupportMailtoHref(
    {
      name: 'Priya Verma',
      email: 'priya@example.com',
      subject: 'Download question',
      message: 'Where can I find the latest Study Zone APK release?',
    },
    'teamvb27@gmail.com'
  );
  assert.ok(href.startsWith('mailto:teamvb27@gmail.com?'));
  assert.ok(href.includes('Download%20question'));
  assert.ok(href.includes('Priya%20Verma'));
  assert.ok(!href.includes('+'));
});

test('shouldShowDownloadPopup respects autostart, session dismissal, and cooldown', () => {
  const now = 1_700_000_000_000;
  assert.equal(
    shouldShowDownloadPopup({
      dismissedThisSession: false,
      lastShownTimestamp: null,
      now,
      autoStartParam: true,
    }),
    false
  );
  assert.equal(
    shouldShowDownloadPopup({
      dismissedThisSession: true,
      lastShownTimestamp: null,
      now,
    }),
    false
  );
  assert.equal(
    shouldShowDownloadPopup({
      dismissedThisSession: false,
      lastShownTimestamp: now - 1000,
      now,
      cooldownMs: 86_400_000,
    }),
    false
  );
  assert.equal(
    shouldShowDownloadPopup({
      dismissedThisSession: false,
      lastShownTimestamp: now - 90_000_000,
      now,
      cooldownMs: 86_400_000,
    }),
    true
  );
});

test('computeHeroStage clamps progress and smoothly transitions ecosystem labels', () => {
  const start = computeHeroStage(-0.5);
  const mid = computeHeroStage(0.55);
  const end = computeHeroStage(2);

  assert.equal(start.stageLabel, 'Study Zone');
  assert.equal(mid.stageLabel, 'Kush AI');
  assert.equal(end.stageLabel, 'Kush AI Studio');
  assert.ok(end.phoneOffsetZ > start.phoneOffsetZ);
  assert.equal(start.accentHueMix, 0);
  assert.equal(end.accentHueMix, 1);
});

test('founders route and brand data integrity follow honest constraints', async () => {
  const { FOUNDERS, STUDY_ZONE_MODULES, KUSH_AI_GURU_MODES, SUPPORT_FAQS } = await import(
    '../data/brand'
  );

  assert.equal(normalizeRouteFromHash('#/founders'), '/founders');
  assert.equal(normalizeRouteFromHash('#/FOUNDERS/'), '/founders');
  const foundersMeta = getRouteMeta('/founders');
  assert.match(foundersMeta.title, /Founders/);
  assert.match(foundersMeta.description, /Bhairamdeen Kushwaha/);
  assert.match(foundersMeta.description, /Vikas Vishwakarma/);

  assert.equal(FOUNDERS.length, 2);
  assert.equal(FOUNDERS[0].initials, 'BK');
  assert.equal(FOUNDERS[1].initials, 'VV');
  for (const f of FOUNDERS) {
    assert.equal(f.bioEn, '');
    assert.equal(f.messageEn, '');
  }

  assert.equal(STUDY_ZONE_MODULES.length, 8);
  for (const m of STUDY_ZONE_MODULES) {
    assert.ok(m.benefitEn.length > 10);
    assert.ok(m.benefitHi.length > 10);
    assert.equal(m.howToUseEn.length, 3);
    assert.equal(m.howToUseHi.length, 3);
  }

  assert.equal(KUSH_AI_GURU_MODES.length, 7);
  const uniqueShapes = new Set(KUSH_AI_GURU_MODES.map((g) => g.shapeVariant));
  assert.equal(uniqueShapes.size, 7);
  assert.ok(SUPPORT_FAQS.length >= 6);
});

