import { detectBotSubmission, escapeHtml } from './_botShield.js';

const RESEND_KEY = process.env.RESEND_API_KEY || '';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { from_name, from_email, company_name, phone, message, subject, website_url, _hp, _ts } = req.body || {};

  if (!from_email || !String(from_email).includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  const botReason = detectBotSubmission({
    name: from_name || '',
    email: from_email,
    phone: phone || '',
    message: message || '',
    honeypot: website_url || _hp || '',
    submittedAtMs: _ts,
  });
  if (botReason) {
    console.warn(`[CEDEXX /api/send] Blocked spam submission (${botReason}) for ${from_email}`);
    return res.status(200).json({ success: true, filtered: true });
  }

  // Send to both support and daisy
  const adminEmails = ['support@cedexx.net', 'daisy@cedexx.net'];
  const cleanEmail = String(from_email).trim().toLowerCase();
  const cleanName = String(from_name || 'there').trim();
  const firstName = cleanName.split(/\s+/)[0] || 'there';

  try {
    if (!RESEND_API_KEY) {
      return res.status(200).json({ success: true, warning: 'RESEND_API_KEY not configured' });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: 'CEDEXX Contact <support@cedexx.net>',
        to: adminEmails,
        subject: subject || `New Message from ${cleanName}`,
        reply_to: cleanEmail,
        html: `
          <div style="font-family: inherit; font-size: 14px; padding: 20px; border: 1px solid #f1f1f1; border-radius: 12px;">
            <h2 style="color: #050249;">New Inquiry Received</h2>
            <hr />
            <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
            <p><strong>Company/Type:</strong> ${escapeHtml(company_name || 'N/A')}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-line;">${escapeHtml(message || '')}</p>
            <hr />
            <p style="font-size: 10px; color: #999;">Sent via Cedexx Platform</p>
          </div>
        `,
      }),
    });

    // Send direct confirmation + CEDEXX contact info back to visitor
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: 'CEDEXX Support <support@cedexx.net>',
        to: [cleanEmail],
        reply_to: 'support@cedexx.net',
        subject: 'We received your message — CEDEXX Care ((754) 432-2201)',
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b; font-size: 15px; line-height: 1.6; padding: 20px;">
            <h2 style="color: #050249; margin-top: 0;">Thanks for reaching out to CEDEXX</h2>
            <p>Hi ${escapeHtml(firstName)},</p>
            <p>We received your inquiry and a member of our support team will follow up shortly.</p>
            <div style="background: #f8fafc; border-left: 4px solid #050249; padding: 14px 16px; border-radius: 6px; margin: 16px 0; font-size: 14px;">
              <div><strong>Direct Phone:</strong> <a href="tel:+17544322201" style="color: #050249; font-weight: 700;">(754) 432-2201</a></div>
              <div><strong>Support Email:</strong> <a href="mailto:support@cedexx.net" style="color: #050249;">support@cedexx.net</a></div>
              <div><strong>Website:</strong> <a href="https://www.cedexx.net" style="color: #050249;">www.cedexx.net</a></div>
            </div>
            <p style="font-size: 13px; color: #64748b;">Need immediate help enrolling or checking telehealth coverage? Call us at (754) 432-2201 or reply directly to this email.</p>
          </div>
        `,
        text: `Hi ${firstName},\n\nWe received your inquiry at CEDEXX and our team will reply shortly.\n\nDirect Phone: (754) 432-2201\nSupport Email: support@cedexx.net\nWebsite: https://www.cedexx.net`,
      }),
    }).catch((err) => console.warn('[CEDEXX /api/send] Visitor confirm failed:', err?.message));

    const data = await response.json();
    res.status(response.ok ? 200 : 400).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
