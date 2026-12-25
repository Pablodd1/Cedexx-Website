/**
 * Unified Anti-Spam, Anti-Bot-Fingerprint, AI-Slop & Bounce-Prevention Guard (CEDEXX mirror).
 * Kept identical to ai-dynamics-v2-gitrepo/scripts/lib/deliverability-guard.mjs.
 */
import fs from 'node:fs'
import path from 'node:path'

const EMAIL_RE = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/
const URL_RE = /https?:\/\/[^\s<>"')]+/gi

export const PUBLIC_WEBMAIL_DOMAINS = new Set([
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com',
  'icloud.com', 'live.com', 'msn.com', 'bellsouth.net', 'att.net', 'comcast.net',
])

const TYPO_DOMAINS = new Set([
  'gmial.com', 'gmal.com', 'gamil.com', 'gnail.com', 'gmail.co', 'gmail.cm',
  'hotmal.com', 'hotnail.com', 'hotmial.com', 'outlok.com', 'outllok.com',
  'yaho.com', 'yahooo.com', 'yhoo.com', 'icoud.com', 'icloud.co',
])

const DISPOSABLE_DOMAINS = new Set([
  'example.com', 'test.com', 'mailinator.com', 'guerrillamail.com',
  'tempmail.com', '10minutemail.com', 'yopmail.com', 'sharklasers.com',
  'trashmail.com', 'throwawaymail.com', 'dispostable.com', 'fakeinbox.com',
  'getnada.com', 'maildrop.cc', 'temp-mail.org',
])

const RISKY_SYSTEM_LOCALS = new Set([
  'noreply', 'no-reply', 'donotreply', 'do-not-reply', 'mailer-daemon',
  'postmaster', 'webmaster', 'hostmaster', 'abuse', 'privacy', 'legal',
  'dmca', 'security', 'compliance', 'billing', 'accounting', 'accounts',
  'payroll', 'hr', 'careers', 'jobs', 'press', 'media', 'pr',
  'unsubscribe', 'bounce', 'notifications', 'alerts', 'newsletter', 'automated', 'bot',
  '1099', 'epleadings', 'mychart',
])

const URL_SHORTENERS = [
  'bit.ly/', 'tinyurl.com/', 't.co/', 'goo.gl/', 'ow.ly/', 'is.gd/',
  'cutt.ly/', 'rb.gy/', 'shorturl.at/', 'tiny.cc/', 'rebrand.ly/',
]

export const SPAM_PHRASES = [
  'act now', 'click here', '100% free', 'limited time', 'urgent',
  'risk-free', 'guaranteed', 'pay $0', 'zero risk guarantee',
  'money back', 'exclusive deal', 'double your', 'free money',
  'dear friend', 'congratulations', 'buy now', 'order now',
  'as seen on', 'no obligation', 'winner',
]

export const AI_SLOP_PHRASES = [
  'i hope this email finds you well',
  'i hope this finds you well',
  "in today's fast-paced",
  "in today's digital",
  'delve into',
  'game-changer',
  'game changer',
  'unleash',
  'unlock your',
  'elevate your',
  'supercharge',
  'revolutionize',
  'seamless integration',
  'seamlessly',
  'synergy',
  'cutting-edge',
  'tapestry',
  'testament to',
  "it's not just",
  'thrilled to share',
  'excited to announce',
  'exploring a pilot project',
]

const ARTIFACT_REGEXES = [
  /\$0(?:\.00)?\s*\/\s*(?:nt|night|mo|month|yr|year)/i,
  /\b(?:avg|average|rate|price)\s+\$0\b/i,
  /\b(?:undefined|nan|null)\b/i,
  /\[object\s+object\]/i,
  /\{\{[^}]+\}\}/,
  /\{(?:hotel_name|short_name|area|first_name|company)\}/,
]

const TRAILING_STOPWORDS = new Set(['by', 'of', 'for', 'at', 'the', 'and', 'or', 'to', 'in', 'on', 'with', 'from', 'a', 'an'])

export function isCleanDeliverableEmail(email = '') {
  const em = String(email || '').trim().toLowerCase()
  if (!em || em.length > 254 || !EMAIL_RE.test(em)) return { ok: false, reason: 'invalid_email_format' }
  const [local, dom] = em.split('@')
  if (DISPOSABLE_DOMAINS.has(dom)) return { ok: false, reason: `disposable_domain:${dom}` }
  if (TYPO_DOMAINS.has(dom)) return { ok: false, reason: `typo_domain:${dom}` }
  if (RISKY_SYSTEM_LOCALS.has(local)) return { ok: false, reason: `system_or_non_decision_role:${local}@` }
  if (dom === 'gmail.com' && (local.match(/\./g) || []).length >= 4) return { ok: false, reason: 'dotted_gmail_spam' }
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return { ok: false, reason: 'malformed_local_part' }
  return { ok: true, reason: 'ok' }
}

export function cleanShortName(name = '', maxWords = 4) {
  const words = String(name || '')
    .split(',')[0]
    .replace(/\b(p\.?a\.?|p\.?l\.?l\.?c\.?|l\.?l\.?c\.?|inc\.?|corp\.?|md|pa)\b\.?/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, maxWords)
  while (words.length > 1 && TRAILING_STOPWORDS.has(words[words.length - 1].toLowerCase().replace(/[.,:\-&]/g, ''))) {
    words.pop()
  }
  return words.join(' ').replace(/[,:\-&]+$/, '').trim().toLowerCase() || 'your team'
}

export function inspectOutboundEmail({
  toEmail = '',
  subject = '',
  textBody = '',
  isColdStep1 = true,
  hasReplyThread = false,
  forbiddenBrandStrings = [],
} = {}) {
  const issues = []
  const emCheck = isCleanDeliverableEmail(toEmail)
  if (!emCheck.ok) issues.push(emCheck.reason)

  const subj = String(subject || '').trim()
  const body = String(textBody || '').trim()
  const combined = `${subj}\n${body}`.toLowerCase()

  if (!subj) issues.push('empty_subject')
  if (subj.length > 78) issues.push(`subject_too_long:${subj.length}`)
  if ((isColdStep1 || !hasReplyThread) && /^(?:re|fw|fwd)\s*:/i.test(subj)) {
    issues.push('fake_reply_or_forward_prefix')
  }
  if ((subj.match(/\(/g) || []).length !== (subj.match(/\)/g) || []).length) {
    issues.push('unmatched_parenthesis_in_subject')
  }
  if (subj.includes('!')) issues.push('exclamation_in_subject')
  if ((body.match(/!/g) || []).length > 1) issues.push('too_many_exclamations')

  const capsWords = (subj.match(/\b[A-Z]{4,}\b/g) || []).filter(
    (w) => !['HTML', 'HTTP', 'HIPAA', 'MBMB', 'AAPC', 'MIAMI', 'RCM', 'EHR', 'CEDEXX'].includes(w)
  )
  if (capsWords.length >= 2) issues.push(`all_caps_subject:${capsWords.slice(0, 3).join(',')}`)

  for (const rx of ARTIFACT_REGEXES) {
    const m = rx.exec(`${subj}\n${body}`)
    if (m) issues.push(`artifact:${m[0].slice(0, 40)}`)
  }
  for (const p of SPAM_PHRASES) {
    if (combined.includes(p)) issues.push(`spam_phrase:${p}`)
  }
  for (const p of AI_SLOP_PHRASES) {
    if (combined.includes(p)) issues.push(`ai_slop:${p}`)
  }
  for (const p of forbiddenBrandStrings) {
    if (p && combined.includes(p.toLowerCase())) issues.push(`stale_or_cross_brand:${p}`)
  }
  for (const sh of URL_SHORTENERS) {
    if (combined.includes(sh)) issues.push(`url_shortener:${sh}`)
  }

  const emDashCount = (body.match(/—/g) || []).length
  if (emDashCount > 2) issues.push(`ai_em_dash_overuse:${emDashCount}`)

  const urls = (body.match(URL_RE) || []).filter((u) => !/unsubscribe|optout|opt-out/i.test(u))
  if (isColdStep1 && urls.length > 2) issues.push(`too_many_cold_links:${urls.length}`)

  const words = (body.match(/\b\w+\b/g) || []).length
  if (isColdStep1 && words > 175) issues.push(`cold_email_too_long:${words}_words`)

  return { ok: issues.length === 0, issues }
}

export function inspectOutboundSms(message = '', { checkQuietHours = true } = {}) {
  const issues = []
  const msg = String(message || '').trim()
  const low = msg.toLowerCase()
  if (!msg) issues.push('empty_sms')
  if (msg.length > 320) issues.push(`sms_too_long:${msg.length}`)
  if (!low.includes('stop')) issues.push('missing_stop_opt_out')
  for (const sh of URL_SHORTENERS) if (low.includes(sh)) issues.push(`shortener:${sh}`)
  for (const p of SPAM_PHRASES) if (low.includes(p)) issues.push(`spam_phrase:${p}`)
  for (const p of AI_SLOP_PHRASES) if (low.includes(p)) issues.push(`ai_slop:${p}`)
  if (checkQuietHours) {
    const hourStr = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }).format(new Date())
    const hour = Number(hourStr)
    if (hour < 8 || hour >= 20) issues.push(`outside_local_sms_hours:${hour}:00_ET`)
  }
  return { ok: issues.length === 0, issues }
}

export function checkHoldLock(rootDir) {
  const p = path.join(rootDir, 'data', 'OUTREACH_HOLD.lock')
  if (fs.existsSync(p)) {
    return { held: true, file: p, reason: fs.readFileSync(p, 'utf8').trim() }
  }
  return { held: false, file: null, reason: '' }
}

export function humanDelayMs(minSec = 28, maxSec = 62) {
  const sec = minSec + Math.random() * Math.max(1, maxSec - minSec)
  return Math.round(sec * 1000)
}
