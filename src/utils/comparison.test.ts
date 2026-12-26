import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRODUCTION_APP_URL,
  clampPercent,
  stepPercent,
  computePointerPercent,
  isAllowedProductionUrl,
  computeEvolutionProgress,
  getAdjacentIndex,
  computeTiltTransform,
  formatTimerSeconds,
  isReadOnlySqlQuery,
  extractFirstName,
} from './comparison';

test('clampPercent enforces safe slider bounds and handles non-finite inputs', () => {
  assert.equal(clampPercent(-10), 2);
  assert.equal(clampPercent(120), 98);
  assert.equal(clampPercent(48.34), 48.3);
  assert.equal(clampPercent(Number.NaN), 50);
});

test('stepPercent adjusts keyboard navigation within bounds', () => {
  assert.equal(stepPercent(50, 5), 55);
  assert.equal(stepPercent(3, -10), 2);
  assert.equal(stepPercent(96, 10), 98);
});

test('computePointerPercent converts client coordinates to clamped percentage', () => {
  assert.equal(computePointerPercent(250, 100, 300), 50);
  assert.equal(computePointerPercent(50, 100, 300), 2);
  assert.equal(computePointerPercent(500, 100, 300), 98);
  assert.equal(computePointerPercent(200, 100, 0), 50);
});

test('isAllowedProductionUrl accepts only https://mbani-academy.pages.dev origin', () => {
  assert.equal(isAllowedProductionUrl(PRODUCTION_APP_URL), true);
  assert.equal(isAllowedProductionUrl(`${PRODUCTION_APP_URL}/#courses`), true);
  assert.equal(isAllowedProductionUrl('https://example.com'), false);
  assert.equal(isAllowedProductionUrl('http://mbani-academy.pages.dev'), false);
  assert.equal(isAllowedProductionUrl('not-a-url'), false);
});

test('computeEvolutionProgress and getAdjacentIndex calculate timeline position', () => {
  assert.equal(computeEvolutionProgress(0, 6), 0);
  assert.equal(computeEvolutionProgress(5, 6), 100);
  assert.equal(computeEvolutionProgress(2, 5), 50);
  assert.equal(computeEvolutionProgress(0, 1), 100);
  assert.equal(getAdjacentIndex(0, 'prev', 6), 0);
  assert.equal(getAdjacentIndex(5, 'next', 6), 5);
  assert.equal(getAdjacentIndex(2, 'next', 6), 3);
  assert.equal(getAdjacentIndex(2, 'prev', 6), 1);
});

test('computeTiltTransform computes bounded 3D angles and cursor spotlight coordinates', () => {
  const center = computeTiltTransform(150, 100, 300, 200, 8);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glowX, 50);
  assert.equal(center.glowY, 50);

  const corner = computeTiltTransform(300, 0, 300, 200, 8);
  assert.equal(corner.rotateY, 8);
  assert.equal(corner.rotateX, 8);
  assert.equal(corner.glowX, 100);
  assert.equal(corner.glowY, 0);
});

test('formatTimerSeconds formats countdown clock safely', () => {
  assert.equal(formatTimerSeconds(1800), '30:00');
  assert.equal(formatTimerSeconds(65), '01:05');
  assert.equal(formatTimerSeconds(-5), '00:00');
});

test('isReadOnlySqlQuery permits read-only statements and blocks writes', () => {
  assert.equal(isReadOnlySqlQuery('SELECT * FROM orders LIMIT 5;'), true);
  assert.equal(isReadOnlySqlQuery('WITH t AS (SELECT 1) SELECT * FROM t;'), true);
  assert.equal(isReadOnlySqlQuery('PRAGMA table_info(orders);'), true);
  assert.equal(isReadOnlySqlQuery('DROP TABLE orders;'), false);
  assert.equal(isReadOnlySqlQuery('DELETE FROM orders;'), false);
});

test('extractFirstName formats capitalized first token cleanly', () => {
  assert.equal(extractFirstName('  alex mbani  '), 'Alex');
  assert.equal(extractFirstName('sara'), 'Sara');
  assert.equal(extractFirstName('   '), '');
});


