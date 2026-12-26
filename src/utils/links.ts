/**
 * Pure URL and phone-number formatting helpers for Iraqi local store links.
 */

export function normalizeIraqPhoneDigits(phone: string): string {
  const digits = phone.replace(/\D+/g, '');
  if (!digits) {
    return '';
  }
  if (digits.startsWith('00964')) {
    return digits.slice(2);
  }
  if (digits.startsWith('964')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `964${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppChatUrl(phone: string, prefillText?: string): string {
  const normalized = normalizeIraqPhoneDigits(phone);
  if (!normalized) {
    return 'https://wa.me/';
  }
  const base = `https://wa.me/${normalized}`;
  if (!prefillText || !prefillText.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(prefillText.trim())}`;
}

export function buildTelUrl(phone: string): string {
  const digits = phone.replace(/\D+/g, '');
  return digits ? `tel:${digits}` : 'tel:';
}

export function formatLocalIraqPhone(phone: string): string {
  const digits = phone.replace(/\D+/g, '');
  if (digits.length === 11 && digits.startsWith('0')) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }
  return phone.trim();
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeLinkHref(url: string): string {
  return isSafeExternalUrl(url) ? url : '#';
}
