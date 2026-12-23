// Shared anti-bot & spam detector for CEDEXX lead & inquiry endpoints

const RANDOM_GIBBERISH_CASE_REGEX = /(?:[a-z][A-Z]){3,}|(?:[A-Z][a-z]){4,}/;
const DOTTED_GMAIL_REGEX = /^([^.@]+\.){4,}[^.@]+@gmail\.com$/i;
const INVALID_NANP_AREA_REGEX = /^(?:[01]\d\d|\d11|555|532|521|522|533|544|566|577|588)/;
const DISPOSABLE_OR_TEST_DOMAINS = new Set([
  'example.com',
  'test.com',
  'mailinator.com',
  'guerrillamail.com',
  'tempmail.com',
  '10minutemail.com',
  'yopmail.com',
  'sharklasers.com',
  'trashmail.com',
]);

export function escapeHtml(str = '') {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSuspiciousPhone(phone = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return false;
  const nanp = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (nanp.length === 10) {
    if (/^(\d)\1{9}$/.test(nanp) || nanp === '1234567890' || nanp === '0123456789') return true;
    if (INVALID_NANP_AREA_REGEX.test(nanp)) return true;
  }
  return false;
}

export function detectBotSubmission({
  name = '',
  email = '',
  phone = '',
  message = '',
  honeypot = '',
  submittedAtMs = 0,
} = {}) {
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return 'honeypot_filled';
  }

  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return 'invalid_email';
  }

  const domain = cleanEmail.split('@')[1] || '';
  if (DISPOSABLE_OR_TEST_DOMAINS.has(domain) || /(trustedvirtualteam\.com|hedgestoneadvisors\.com|panelready\.co)/i.test(domain)) {
    return 'disposable_or_vendor_domain';
  }

  if (DOTTED_GMAIL_REGEX.test(cleanEmail)) {
    return 'dotted_gmail_spam';
  }

  if (isSuspiciousPhone(phone)) {
    return 'invalid_phone';
  }

  const trimmedName = String(name || '').trim();
  if (trimmedName) {
    const isSingleToken = !/\s/.test(trimmedName);
    const upperCount = (trimmedName.match(/[A-Z]/g) || []).length;
    const lowerCount = (trimmedName.match(/[a-z]/g) || []).length;
    const upperTransitions = (trimmedName.match(/[a-z][A-Z]/g) || []).length;
    if (
      isSingleToken &&
      trimmedName.length >= 10 &&
      ((upperCount >= 4 && lowerCount >= 3) ||
        upperTransitions >= 3 ||
        RANDOM_GIBBERISH_CASE_REGEX.test(trimmedName))
    ) {
      return 'gibberish_name';
    }
  }

  const trimmedMsg = String(message || '').trim();
  if (trimmedMsg && /^\d{10}$/.test(trimmedMsg) && trimmedName && !/\s/.test(trimmedName)) {
    return 'numeric_bot_payload';
  }

  if (submittedAtMs !== undefined && submittedAtMs !== null && submittedAtMs !== '') {
    const ts = Number(submittedAtMs);
    if (Number.isFinite(ts) && ts > 0) {
      const elapsed = Date.now() - ts;
      if (elapsed >= 0 && elapsed < 1000) {
        return 'too_fast';
      }
    }
  }

  return null;
}
