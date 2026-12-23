import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getAdminEmails } from './client-email.js';
import { detectBotSubmission, escapeHtml } from './_botShield.js';

const RESEND_KEY = process.env.RESEND_API_KEY || '';
const TELEGRAM_BOT = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT = process.env.TELEGRAM_CHAT_ID || '';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use POST.' });
  }

  const { name, email, phone, role, message, website_url, _hp, _ts } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and email are required.' });
  }

  const botReason = detectBotSubmission({
    name,
    email,
    phone: phone || '',
    message: message || '',
    honeypot: website_url || _hp || '',
    submittedAtMs: _ts,
  });
  if (botReason) {
    console.warn(`[CEDEXX partner-lead] Blocked spam (${botReason}) for ${email}`);
    return res.status(200).json({ success: true, filtered: true, message: 'Partner inquiry received successfully.' });
  }

  const cleanEmail = String(email).trim().toLowerCase();
  const cleanName = String(name).trim();
  const firstName = cleanName.split(/\s+/)[0] || 'there';

  let emailDelivered = false;
  let telegramDelivered = false;
  let deliveryError = '';

  // 1. Send Email Notification to Admins
  if (RESEND_KEY) {
    const adminRecipients = getAdminEmails();
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${RESEND_KEY}`,
        },
        body: JSON.stringify({
          from: 'CEDEXX Partnerships <support@cedexx.net>',
          to: adminRecipients,
          reply_to: cleanEmail,
          subject: `🤝 New Partner/Institutional Lead: ${cleanName} (${role || 'Partner'})`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #1e293b;">
              <h2 style="color: #050249; margin-bottom: 4px;">🤝 New Partner / Institutional Lead Received</h2>
              <p style="color: #64748b; font-size: 14px; margin-top: 0;">A new partner or institutional inquiry was submitted via the CEDEXX Partners portal.</p>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr><td style="padding: 8px 0; color: #64748b; width: 140px;"><strong>Name:</strong></td><td>${escapeHtml(cleanName)}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email:</strong></td><td><a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;"><strong>Phone:</strong></td><td>${escapeHtml(phone || 'N/A')}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b;"><strong>Role / Type:</strong></td><td><span style="background: #ebf3fb; color: #050249; padding: 3px 8px; border-radius: 6px; font-weight: bold;">${escapeHtml(role || 'Partner')}</span></td></tr>
                <tr><td style="padding: 8px 0; color: #64748b; vertical-align: top;"><strong>Message:</strong></td><td style="white-space: pre-wrap;">${escapeHtml(message || 'N/A')}</td></tr>
              </table>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
              <p style="font-size: 12px; color: #94a3b8;">CEDEXX Partner Program • Powered by Lyric Health</p>
            </div>
          `,
        }),
      });
      if (resendRes.ok) {
        emailDelivered = true;
        // Send partner confirmation + CEDEXX direct contact info
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${RESEND_KEY}`,
          },
          body: JSON.stringify({
            from: 'CEDEXX Partnerships <support@cedexx.net>',
            to: [cleanEmail],
            reply_to: 'support@cedexx.net',
            subject: 'Partnership Inquiry Received — CEDEXX ((754) 432-2201)',
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b; font-size: 15px; line-height: 1.6; padding: 20px;">
                <h2 style="color: #050249; margin-top: 0;">Thank you for contacting CEDEXX Partnerships</h2>
                <p>Hi ${escapeHtml(firstName)},</p>
                <p>We received your partnership inquiry (${escapeHtml(role || 'Partner')}) and our team will reach out shortly.</p>
                <div style="background: #f8fafc; border-left: 4px solid #050249; padding: 14px 16px; border-radius: 6px; margin: 16px 0; font-size: 14px;">
                  <div><strong>Direct Phone:</strong> <a href="tel:+17544322201" style="color: #050249; font-weight: 700;">(754) 432-2201</a></div>
                  <div><strong>Email:</strong> <a href="mailto:support@cedexx.net" style="color: #050249;">support@cedexx.net</a></div>
                  <div><strong>Website:</strong> <a href="https://www.cedexx.net" style="color: #050249;">www.cedexx.net</a></div>
                </div>
              </div>
            `,
          }),
        }).catch(() => {});
      } else {
        const errBody = await resendRes.text().catch(() => '');
        deliveryError = `Resend HTTP ${resendRes.status}: ${errBody.slice(0, 150)}`;
        console.error('[PARTNER LEAD EMAIL ERROR]', deliveryError);
      }
    } catch (e: any) {
      deliveryError = e?.message || String(e);
      console.error('[PARTNER LEAD EMAIL ERROR]', e);
    }
  }

  // 2. Telegram Alert
  if (TELEGRAM_BOT && TELEGRAM_CHAT) {
    try {
      const text = [
        '🤝 <b>NEW PARTNER / INSTITUTIONAL LEAD</b> — CEDEXX',
        `👤 <b>Name:</b> ${name}`,
        `📧 <b>Email:</b> ${email}`,
        phone ? `📞 <b>Phone:</b> ${phone}` : null,
        role ? `🏷️ <b>Role:</b> ${role}` : null,
        message ? `💬 <b>Message:</b> ${message}` : null,
      ].filter(Boolean).join('\n');

      const tgRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT,
          text,
          parse_mode: 'HTML',
        }),
      });
      if (tgRes.ok) {
        telegramDelivered = true;
      }
    } catch (e) {
      console.error('[PARTNER TELEGRAM ERROR]', e);
    }
  }

  if (!emailDelivered && !telegramDelivered) {
    return res.status(502).json({
      success: false,
      error: 'Unable to deliver partner inquiry right now. Please email support@cedexx.net or call (754) 432-2201.',
      detail: deliveryError || 'No delivery channel succeeded',
    });
  }

  return res.status(200).json({ success: true, message: 'Partner inquiry received successfully.' });
}
