import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nextCarouselIndex,
  getVisibleCarouselWindow,
  toggleAccordionItem,
  validateInquiryForm,
  generateDispatchReference,
  type InquiryFormInput,
} from './tipicLogic';

test('nextCarouselIndex cycles forward and backward cleanly', () => {
  assert.equal(nextCarouselIndex(0, 'next', 6), 1);
  assert.equal(nextCarouselIndex(5, 'next', 6), 0);
  assert.equal(nextCarouselIndex(0, 'prev', 6), 5);
  assert.equal(nextCarouselIndex(2, 'prev', 6), 1);
  assert.equal(nextCarouselIndex(0, 'next', 0), 0);
});

test('getVisibleCarouselWindow wraps around circularly without duplicates', () => {
  const items = ['A', 'B', 'C', 'D', 'E'];
  assert.deepEqual(getVisibleCarouselWindow(items, 0, 3), ['A', 'B', 'C']);
  assert.deepEqual(getVisibleCarouselWindow(items, 3, 3), ['D', 'E', 'A']);
  assert.deepEqual(getVisibleCarouselWindow(items, 4, 3), ['E', 'A', 'B']);
  assert.deepEqual(getVisibleCarouselWindow([], 0, 3), []);
});

test('toggleAccordionItem opens closed item and collapses open item', () => {
  assert.equal(toggleAccordionItem(null, 'faq-1'), 'faq-1');
  assert.equal(toggleAccordionItem('faq-1', 'faq-1'), null);
  assert.equal(toggleAccordionItem('faq-1', 'faq-2'), 'faq-2');
});

test('validateInquiryForm rejects invalid or incomplete inquiries', () => {
  const invalid: InquiryFormInput = {
    fullName: 'A',
    organization: '',
    email: 'invalid-email',
    phone: '123',
    port: '',
    serviceType: 'P&I Claims Handling',
    urgency: 'urgent-24-7',
    vesselName: '',
    message: 'Help',
  };

  const result = validateInquiryForm(invalid);
  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.port);
  assert.ok(result.errors.message);
});

test('validateInquiryForm accepts valid maritime dispatch request', () => {
  const validInput: InquiryFormInput = {
    fullName: 'Capt. Henrik Lindqvist',
    organization: 'Nordic Shipping Mutual',
    email: 'claims@nordicmutual.example',
    phone: '+45 33 14 22 80',
    port: 'Rades',
    serviceType: 'Marine Surveys & Inspections',
    urgency: 'urgent-24-7',
    vesselName: 'MV Nordic Horizon',
    message: 'Requesting immediate P&I surveyor attendance for cargo hatch inspection upon berthing.',
  };

  const result = validateInquiryForm(validInput);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('generateDispatchReference formats deterministic port and urgency reference', () => {
  const ref = generateDispatchReference('La Goulette', 'urgent-24-7', 1765000123456);
  assert.equal(ref, 'TIPIC-LAG-EMRG-23456');

  const stdRef = generateDispatchReference('Sfax', 'standard', 1765000987654);
  assert.equal(stdRef, 'TIPIC-SFA-STD-87654');
});
