import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTelUrl,
  buildWhatsAppChatUrl,
  formatLocalIraqPhone,
  isSafeExternalUrl,
  normalizeIraqPhoneDigits,
  sanitizeLinkHref,
} from './links';

test('normalizeIraqPhoneDigits converts Iraqi local number to 964 format', () => {
  assert.equal(normalizeIraqPhoneDigits('07505634303'), '9647505634303');
  assert.equal(normalizeIraqPhoneDigits('0750 563 4303'), '9647505634303');
  assert.equal(normalizeIraqPhoneDigits('+964 750 563 4303'), '9647505634303');
  assert.equal(normalizeIraqPhoneDigits('009647505634303'), '9647505634303');
});

test('buildWhatsAppChatUrl produces valid wa.me link with optional text', () => {
  assert.equal(buildWhatsAppChatUrl('07505634303'), 'https://wa.me/9647505634303');
  assert.equal(
    buildWhatsAppChatUrl('07505634303', 'سڵاو'),
    `https://wa.me/9647505634303?text=${encodeURIComponent('سڵاو')}`
  );
});

test('buildTelUrl keeps numeric dial digits', () => {
  assert.equal(buildTelUrl('0750 563 4303'), 'tel:07505634303');
});

test('formatLocalIraqPhone groups 11-digit local phone cleanly', () => {
  assert.equal(formatLocalIraqPhone('07505634303'), '0750 563 4303');
  assert.equal(formatLocalIraqPhone('12345'), '12345');
});

test('isSafeExternalUrl and sanitizeLinkHref reject non-http schemes', () => {
  assert.equal(isSafeExternalUrl('https://froshga-barzan.vercel.app/'), true);
  assert.equal(
    isSafeExternalUrl('https://chat.whatsapp.com/Cu2E7eNErn146XeV5YYmyr?s=sw&p=i&mlu=4&ilr=4&iam=2'),
    true
  );
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(sanitizeLinkHref('javascript:alert(1)'), '#');
});
