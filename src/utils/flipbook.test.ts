import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADDITIONAL_DEV_SERVICES,
  CATALOGUE_PAGES,
  DEVELOPMENT_PACKAGES,
  EXCLUSION_GROUPS,
  FAQ_ITEMS,
  PAYMENT_MILESTONES,
  PROCESS_STAGES,
  RECOMMENDATION_OPTIONS,
  SUBSCRIPTION_ADDONS,
  SUBSCRIPTION_COMPARISON,
  SUBSCRIPTION_PLANS,
  TOTAL_PAGES,
} from '../data/catalogue';
import {
  A4_RATIO,
  clampZoom,
  computeBookDimensions,
  computeSpreadLabel,
  findRecommendation,
  groupTocSections,
} from './flipbook';

test('catalogue page sequence covers 22 consecutive pages', () => {
  assert.equal(TOTAL_PAGES, 22);
  assert.equal(CATALOGUE_PAGES.length, 22);
  CATALOGUE_PAGES.forEach((p, idx) => {
    assert.equal(p.pageNumber, idx + 1);
  });
});

test('development packages preserve exact commercial pricing', () => {
  assert.equal(DEVELOPMENT_PACKAGES.length, 4);
  assert.equal(DEVELOPMENT_PACKAGES[0].sriLankaPrice, 'LKR 45,000–65,000');
  assert.equal(DEVELOPMENT_PACKAGES[0].internationalPrice, 'USD 299–449');
  assert.equal(DEVELOPMENT_PACKAGES[1].sriLankaPrice, 'LKR 85,000–150,000');
  assert.equal(DEVELOPMENT_PACKAGES[1].internationalPrice, 'USD 599–999');
  assert.equal(DEVELOPMENT_PACKAGES[2].sriLankaPrice, 'LKR 175,000–350,000');
  assert.equal(DEVELOPMENT_PACKAGES[2].internationalPrice, 'USD 1,499–2,999');
  assert.equal(DEVELOPMENT_PACKAGES[3].sriLankaPrice, 'LKR 350,000+');
  assert.equal(DEVELOPMENT_PACKAGES[3].internationalPrice, 'USD 3,000+');
});

test('subscription plans preserve exact monthly and setup fees', () => {
  assert.equal(SUBSCRIPTION_PLANS.length, 3);
  assert.equal(SUBSCRIPTION_PLANS[0].monthlyLkr, 'LKR 3,990');
  assert.equal(SUBSCRIPTION_PLANS[0].setupLkr, 'LKR 10,000');
  assert.equal(SUBSCRIPTION_PLANS[1].monthlyLkr, 'LKR 6,990');
  assert.equal(SUBSCRIPTION_PLANS[1].setupUsd, 'USD 149');
  assert.equal(SUBSCRIPTION_PLANS[2].monthlyLkr, 'LKR 14,990');
  assert.equal(SUBSCRIPTION_PLANS[2].monthlyUsd, 'USD 99');
  assert.equal(SUBSCRIPTION_PLANS[2].setupLkr, 'LKR 45,000');
  assert.equal(SUBSCRIPTION_PLANS[2].setupUsd, 'USD 299');
});

test('comparison, services, exclusions, process, milestones, FAQs and recommendations match spec', () => {
  assert.equal(SUBSCRIPTION_COMPARISON.length, 13);
  assert.equal(ADDITIONAL_DEV_SERVICES.length, 11);
  assert.equal(SUBSCRIPTION_ADDONS.length, 7);
  const totalExclusions = EXCLUSION_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  assert.equal(totalExclusions, 16);
  assert.equal(PROCESS_STAGES.length, 8);
  const milestoneSum = PAYMENT_MILESTONES.reduce((sum, m) => sum + m.percentage, 0);
  assert.equal(milestoneSum, 100);
  assert.equal(FAQ_ITEMS.length, 7);
  assert.equal(RECOMMENDATION_OPTIONS.length, 8);

  for (const option of RECOMMENDATION_OPTIONS) {
    assert.ok(option.targetPage >= 1 && option.targetPage <= TOTAL_PAGES);
  }
});

test('computeBookDimensions returns portrait A4 on mobile and spread A4 on desktop', () => {
  const mobile = computeBookDimensions(390, 720);
  assert.equal(mobile.isPortrait, true);
  assert.ok(mobile.width < 390);
  assert.ok(Math.abs(mobile.width / mobile.height - A4_RATIO) < 0.02);

  const desktop = computeBookDimensions(1440, 760);
  assert.equal(desktop.isPortrait, false);
  assert.ok(desktop.width * 2 < 1440);
  assert.ok(Math.abs(desktop.width / desktop.height - A4_RATIO) < 0.02);
});

test('computeSpreadLabel handles cover, interior spreads, back cover, and mobile', () => {
  assert.equal(computeSpreadLabel(0, 22, false), '01 / 22');
  assert.equal(computeSpreadLabel(1, 22, false), '02–03 / 22');
  assert.equal(computeSpreadLabel(2, 22, false), '02–03 / 22');
  assert.equal(computeSpreadLabel(10, 22, false), '10–11 / 22');
  assert.equal(computeSpreadLabel(21, 22, false), '22 / 22');
  assert.equal(computeSpreadLabel(4, 22, true), '05 / 22');
});

test('clampZoom, findRecommendation, and groupTocSections behave properly', () => {
  assert.equal(clampZoom(0.2), 0.8);
  assert.equal(clampZoom(2.5), 1.6);
  assert.equal(clampZoom(1.15), 1.15);

  const rec = findRecommendation('sell-online');
  assert.equal(rec?.recommended, 'E-COMMERCE WEBSITE');
  assert.equal(rec?.targetPage, 6);

  const sections = groupTocSections();
  assert.ok(sections.length >= 6);
  assert.equal(sections[0].section, 'Publication');
});
