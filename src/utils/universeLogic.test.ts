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
