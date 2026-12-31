export interface CampaignRecipient {
  email: string;
  first_name?: string;
  company?: string;
  segment?: 'family' | 'school' | 'corporate' | 'community' | 'affiliate' | 'general';
}

export interface CampaignTemplate {
  track: 'family' | 'b2b' | 'wellness';
  step: number;
  id: string;
  title: string;
  cadenceLabel: string;
  recommendedDelayDays: number;
  angle: string;
  subject: string;
  altSubject: string;
  preheader: string;
  ctaLabel: string;
  ctaUrl: string;
  summary: string;
  buildHtml: (recipient?: CampaignRecipient) => string;
  buildPlainText: (recipient?: CampaignRecipient) => string;
}

const CEDEXX_URL = 'https://www.cedexx.net';
const ENROLL_URL = 'https://www.cedexx.net/enroll';
const PRICING_URL = 'https://www.cedexx.net/pricing';
const PARTNER_URL = 'https://www.cedexx.net/partners#partner-form';
const LOGO_URL = 'https://www.cedexx.net/images/lyric-logo.webp';

function wrapBrandedEmail({
  preheader,
  badge,
  headline,
  bodyHtml,
  ctaLabel,
  ctaUrl,
  secondaryCtaLabel,
  secondaryCtaUrl,
  psText,
  footerSubline,
}: {
  preheader: string;
  badge: string;
  headline: string;
  bodyHtml: string;
  ctaLabel: string;
  ctaUrl: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  psText?: string;
  footerSubline?: string;
}): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${headline}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
  <!-- Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;">
    ${preheader}
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f7fb;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(5,2,73,0.08);border:1px solid #e2e8f0;">
          
          <!-- Top Brand Header -->
          <tr>
            <td style="background-color:#050249;padding:28px 36px;text-align:left;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:rgba(35,217,176,0.16);color:#23d9b0;font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;padding:5px 12px;border-radius:999px;margin-bottom:10px;">
                      ${badge}
                    </span>
                    <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:900;letter-spacing:-0.5px;">
                      CEDEXX <span style="font-weight:400;font-size:14px;color:#93c5fd;">| Better Care. Here. Now.</span>
                    </h1>
                  </td>
                  <td align="right" valign="top">
                    <span style="color:#23d9b0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;">
                      Powered by Lyric Health
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:36px 36px 24px 36px;">
              <h2 style="margin:0 0 18px 0;color:#050249;font-size:21px;font-weight:800;line-height:1.35;">
                ${headline}
              </h2>
              <div style="font-size:15px;line-height:1.68;color:#334155;">
                ${bodyHtml}
              </div>

              <!-- Primary CTA -->
              <div style="margin:28px 0 24px 0;text-align:left;">
                <a href="${ctaUrl}" style="display:inline-block;background-color:#050249;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:15px 28px;border-radius:12px;letter-spacing:0.4px;box-shadow:0 4px 14px rgba(5,2,73,0.18);">
                  ${ctaLabel} &rarr;
                </a>
                ${secondaryCtaLabel && secondaryCtaUrl ? `
                <a href="${secondaryCtaUrl}" style="display:inline-block;margin-left:12px;color:#050249;font-size:13px;font-weight:700;text-decoration:underline;padding:10px 8px;">
                  ${secondaryCtaLabel}
                </a>` : ''}
              </div>

              <!-- Signature -->
              <div style="margin-top:28px;padding-top:20px;border-top:1px solid #e2e8f0;">
                <p style="margin:0 0 4px 0;font-size:14px;color:#0f172a;font-weight:700;">
                  With intention &amp; care,
                </p>
                <p style="margin:0;font-size:15px;color:#050249;font-weight:800;">
                  Daisy Gonzalez
                </p>
                <p style="margin:2px 0 0 0;font-size:13px;color:#64748b;">
                  ${footerSubline || 'Founder & CEO, CEDEXX · Family, Community & Institutional Wellness'}
                </p>
                <p style="margin:6px 0 0 0;font-size:12px;color:#475569;">
                  📞 <a href="tel:7544322201" style="color:#050249;text-decoration:none;font-weight:600;">(754) 432-2201</a> · 
                  ✉️ <a href="mailto:daisy@cedexx.net" style="color:#050249;text-decoration:none;font-weight:600;">daisy@cedexx.net</a> · 
                  🌐 <a href="${CEDEXX_URL}" style="color:#050249;text-decoration:none;font-weight:600;">cedexx.net</a>
                </p>
              </div>

              ${psText ? `
              <div style="margin-top:18px;background-color:#f8fafc;border-left:3px solid #23d9b0;padding:12px 16px;border-radius:0 8px 8px 0;">
                <p style="margin:0;font-size:13px;color:#475569;line-height:1.5;">
                  <strong style="color:#050249;">P.S.</strong> ${psText}
                </p>
              </div>` : ''}
            </td>
          </tr>

          <!-- Lyric Trust Strip & Compliance Disclaimer -->
          <tr>
            <td style="padding:18px 36px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0 0 8px 0;color:#64748b;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">
                Clinical Care Nationwide Powered By
              </p>
              <img src="${LOGO_URL}" alt="Lyric Health" width="115" style="display:block;margin:0 auto;border:0;" />
              <p style="margin:10px 0 0 0;color:#64748b;font-size:11px;line-height:1.5;">
                One connected wellness solution. Built for families. Designed for communities. Scaled for institutions.<br/>
                <a href="${CEDEXX_URL}" style="color:#050249;text-decoration:none;font-weight:600;">cedexx.net</a> · 
                <a href="${PRICING_URL}" style="color:#64748b;text-decoration:none;">Plans &amp; Pricing</a> · 
                <a href="${ENROLL_URL}" style="color:#64748b;text-decoration:none;">Enroll Now</a> · 
                <a href="${CEDEXX_URL}/terms" style="color:#64748b;text-decoration:none;">Terms</a>
              </p>
              <p style="margin:10px 0 0 0;color:#94a3b8;font-size:10px;line-height:1.5;text-align:left;border-top:1px solid #e2e8f0;padding-top:10px;">
                <strong>IMPORTANT COMPLIANCE &amp; NON-PROVIDER DISCLOSURE:</strong> CEDEXX is a technology and wellness membership platform, <strong>not a medical provider, doctor, or health insurance company</strong>. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical, medical, and behavioral health services are provided independently by licensed healthcare professionals in the <strong>Lyric Health</strong> nationwide network, solely at the treating clinician’s professional judgment (no controlled substances are prescribed). This platform is not for medical emergencies—if you are experiencing a medical emergency, call 911 immediately.
              </p>
              <p style="margin:10px 0 0 0;color:#64748b;font-size:11px;line-height:1.5;text-align:center;">
                CEDEXX · 401 69th St, Miami Beach, FL 33141 · (754) 432-2201<br/>
                Not interested? <a href="mailto:daisy@cedexx.net?subject=Unsubscribe" style="color:#050249;text-decoration:underline;">Unsubscribe</a> or reply STOP anytime.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function greetingFor(r?: CampaignRecipient): string {
  const name = r?.first_name?.trim();
  if (name && !['there', 'partner', 'decision maker', 'family', 'friend'].includes(name.toLowerCase())) {
    return `Hi ${name},`;
  }
  return 'Hello,';
}

function orgMentionFor(r?: CampaignRecipient, fallback = 'your organization'): string {
  return r?.company?.trim() ? r.company.trim() : fallback;
}

/**
 * Y Combinator High-Reply Personal Founder Wrapper (5-6 sentences, mobile 1-screen, zero fluff,
 * immediate proof, low-friction reply ask + clean required non-provider compliance footer).
 */
function wrapYCFounderEmail({
  preheader,
  bodyHtml,
  psText,
}: {
  preheader: string;
  bodyHtml: string;
  psText?: string;
}): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;">
    ${preheader}
  </div>
  <div style="max-width:580px;padding:18px 16px;font-size:15px;line-height:1.62;color:#111827;">
    ${bodyHtml}
    <div style="margin-top:20px;font-size:14px;line-height:1.5;color:#111827;">
      Best,<br/>
      <strong>Daisy Gonzalez</strong><br/>
      Founder &amp; CEO, <a href="${CEDEXX_URL}" style="color:#050249;font-weight:700;text-decoration:none;">CEDEXX</a> (Powered by Lyric Health)<br/>
      <span style="color:#475569;font-size:13px;">(754) 432-2201 · <a href="mailto:daisy@cedexx.net" style="color:#050249;text-decoration:none;">daisy@cedexx.net</a> · <a href="${PARTNER_URL}" style="color:#050249;text-decoration:underline;">cedexx.net/partners</a></span>
    </div>
    ${psText ? `<p style="margin:14px 0 0 0;font-size:13px;color:#475569;"><strong>P.S.</strong> ${psText}</p>` : ''}
    <div style="margin-top:28px;padding-top:12px;border-top:1px solid #e5e7eb;font-size:10px;line-height:1.45;color:#94a3b8;">
      <strong>Compliance Disclosure:</strong> CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health nationwide network. For medical emergencies, call 911. To opt out of future notes, reply "unsubscribe".
    </div>
  </div>
</body>
</html>
  `.trim();
}

// ═══════════════════════════════════════════════════════════════════════════
// TRACK 1: 5-EMAIL FAMILY & HOUSEHOLD FOLLOW-UP CAMPAIGN SEQUENCE
// Crystal-clear benefits of CEDEXX services for families (up to 7 members)
// ═══════════════════════════════════════════════════════════════════════════
export const FAMILY_CAMPAIGN_SEQUENCE: CampaignTemplate[] = [
  // ─── FAMILY EMAIL 1: DAY 1 — 24/7 URGENT CARE & PEDIATRICS FOR UP TO 7 FAMILY MEMBERS ($18.99/MO) ───
  {
    track: 'family',
    step: 1,
    id: 'family-1-urgent-care-household',
    title: 'Email 1: 24/7 Doctor Access for Your Whole Family — Starting at $18.99/mo ($0 Co-Pays)',
    cadenceLabel: 'Week 1 / Day 1 (Tuesday 9:30 AM EST)',
    recommendedDelayDays: 0,
    angle: 'Clear Household Protection — Replace $150–$300 Urgent Care Visits with 1 Membership for Up to 7 Family Members',
    subject: '24/7 doctors for your whole family (up to 7 members) — starting at $18.99/mo',
    altSubject: 'Skip the $200 urgent care bill: 24/7 family doctor access with $0 co-pays',
    preheader: 'One simple CEDEXX membership covers you, your spouse, and your children with $0 visit fees and no insurance required.',
    ctaLabel: 'Protect Your Family Starting at $18.99/mo',
    ctaUrl: ENROLL_URL,
    summary: 'Clearly explains the #1 immediate benefit for families: 24/7 Virtual Urgent Care & Pediatrics for up to 7 household members starting at $18.99/mo (CareNow™), with $0 visit fees, $0 co-pays, digital prescriptions, and school/work excuse notes.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      return wrapBrandedEmail({
        preheader: 'One simple CEDEXX membership covers you, your spouse, and your children with $0 visit fees and no insurance required.',
        badge: 'Family Series 1 of 5 · 24/7 Urgent Care & Pediatrics',
        headline: 'When fever strikes at 10 PM, your family shouldn’t face a 3-hour wait or a $200 urgent care bill.',
        ctaLabel: 'Enroll Your Family Starting at $18.99/mo',
        ctaUrl: ENROLL_URL,
        secondaryCtaLabel: 'Compare All Family Plans',
        secondaryCtaUrl: PRICING_URL,
        psText: 'Have questions before enrolling? Call our friendly support desk anytime at (754) 432-2201 or reply directly to this email.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            Every parent knows the stress of a sudden fever, ear infection, or sinus flu after hours. A single trip to a walk-in urgent care clinic often costs <strong>$150 to $300+ out of pocket</strong>—even when you have insurance.
          </p>
          <p style="margin:0 0 16px 0;">
            At <strong>CEDEXX</strong> (powered by <strong>Lyric Health</strong>), we created a simple, affordable membership that gives your <strong>entire household (up to 7 family members)</strong> 24/7 access to board-certified doctors and pediatricians from your phone or computer.
          </p>

          <div style="background-color:#f8fafc;border:1px solid #cbd5e1;border-radius:14px;padding:20px 22px;margin:18px 0;">
            <p style="margin:0 0 12px 0;font-weight:800;color:#050249;font-size:14px;text-transform:uppercase;letter-spacing:0.5px;">
              What Your Family Gets with CareNow™ ($18.99/month):
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px;color:#334155;line-height:1.65;">
              <tr>
                <td valign="top" width="24" style="padding-bottom:8px;color:#23d9b0;font-weight:900;">✓</td>
                <td style="padding-bottom:8px;"><strong>Covers Up to 7 Family Members:</strong> One flat monthly price covers you, your spouse/partner, and dependents—no per-person fees.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:8px;color:#23d9b0;font-weight:900;">✓</td>
                <td style="padding-bottom:8px;"><strong>$0 Visit Fees &amp; $0 Co-Pays:</strong> Unlimited 24/7 virtual urgent care and pediatric consultations at zero extra cost.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:8px;color:#23d9b0;font-weight:900;">✓</td>
                <td style="padding-bottom:8px;"><strong>Everyday Illnesses Treated Fast:</strong> Cold &amp; flu, sinus &amp; respiratory infections, ear &amp; eye infections, allergies, rashes, and stomach bugs.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:8px;color:#23d9b0;font-weight:900;">✓</td>
                <td style="padding-bottom:8px;"><strong>Digital Prescriptions &amp; Refills:</strong> Sent directly to your preferred local pharmacy when medically appropriate.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:8px;color:#23d9b0;font-weight:900;">✓</td>
                <td style="padding-bottom:8px;"><strong>Digital School &amp; Work Excuse Notes:</strong> Provided digitally after your consultation so your family doesn't miss a beat.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="color:#23d9b0;font-weight:900;">✓</td>
                <td><strong>No Insurance Required:</strong> No deductibles, no surprise bills, and cancel anytime with zero fees.</td>
              </tr>
            </table>
          </div>

          <p style="margin:0;">
            Instead of paying $200+ for a single walk-in clinic visit, your whole family stays protected all month for <strong>$18.99</strong>.
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

Every parent knows the stress of a sudden fever, ear infection, or flu after hours. A single trip to a walk-in urgent care clinic often costs $150 to $300+ out of pocket.

At CEDEXX (powered by Lyric Health), one CareNow™ membership ($18.99/month) gives your entire household (up to 7 family members) 24/7 access to board-certified doctors and pediatricians:

- Covers Up to 7 Family Members under one flat monthly price
- $0 Visit Fees & $0 Co-Pays for unlimited 24/7 virtual urgent care visits
- Treats Cold & Flu, Sinus Infections, Ear & Eye Infections, Allergies & more
- Digital Prescriptions sent directly to your local pharmacy
- Digital School & Work Excuse Notes provided after consults
- No Insurance Required — cancel anytime with zero fees

Enroll Your Family Starting at $18.99/mo: ${ENROLL_URL}

With intention & care,
Daisy Gonzalez | Founder & CEO, CEDEXX
401 69th St, Miami Beach, FL 33141
(754) 432-2201 | daisy@cedexx.net
Unsubscribe: Reply STOP or email daisy@cedexx.net with subject "Unsubscribe".

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911 immediately.`,
  },

  // ─── FAMILY EMAIL 2: DAY 6 — MENTAL WELLNESS, THERAPY & COUNSELING FOR PARENTS, TEENS & COUPLES ───
  {
    track: 'family',
    step: 2,
    id: 'family-2-mental-wellness-therapy',
    title: 'Email 2: Unlimited Family Therapy & Mental Wellness — Add for Just +$8/mo',
    cadenceLabel: 'Week 2 / Day 6 (5 Days Later — Monday/Tuesday 10:00 AM EST)',
    recommendedDelayDays: 5,
    angle: 'Emotional & Behavioral Support — Unlimited Licensed Therapists, Family Counseling & Crisis Support',
    subject: 'Unlimited therapy & mental wellness for your family (just $26.99/mo with Urgent Care)',
    altSubject: 'Caring for your family’s mind & heart: Private virtual counseling with $0 co-pays',
    preheader: 'Traditional therapy costs $150+ per session. Get unlimited licensed therapists + 24/7 Urgent Care for your household for $26.99/mo.',
    ctaLabel: 'Explore CareNow + Mental Wellness ($26.99/mo)',
    ctaUrl: ENROLL_URL,
    summary: 'Follows up on Email 1 by highlighting CEDEXX Mental Wellness ($18.99/mo standalone, or $26.99/mo bundled with 24/7 Urgent Care in CareNow + Mental Wellness). Explains unlimited licensed therapist access, family counseling, anxiety/stress support, and transparent 50%-off specialty psychiatry.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      return wrapBrandedEmail({
        preheader: 'Traditional therapy costs $150+ per session. Get unlimited licensed therapists + 24/7 Urgent Care for your household for $26.99/mo.',
        badge: 'Family Series 2 of 5 · Mental Wellness & Family Therapy',
        headline: 'True family health cares for the whole person—body, mind, and spirit.',
        ctaLabel: 'Start CareNow + Mental Wellness ($26.99/mo)',
        ctaUrl: ENROLL_URL,
        secondaryCtaLabel: 'View Mental Wellness Details',
        secondaryCtaUrl: PRICING_URL,
        psText: 'You can also choose our standalone Mental Wellness membership for $18.99/month, or bundle it with 24/7 Urgent Care for just $8 more ($26.99/month total).',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            Following up on my last note—physical illnesses like colds and ear infections are only half of what modern families navigate. Between work stress, school pressures, anxiety, and life transitions, mental wellness matters just as much.
          </p>
          <p style="margin:0 0 16px 0;">
            Normally, a single private therapy session costs <strong>$150 to $250+ per hour</strong>. With our most popular <strong>CareNow™ + Mental Wellness Bundle ($26.99/month)</strong>, you add full behavioral health and therapy for your household for <strong>just $8 more per month</strong>:
          </p>

          <div style="background-color:#050249;color:#ffffff;border-radius:14px;padding:20px 22px;margin:18px 0;">
            <p style="margin:0 0 12px 0;color:#23d9b0;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;">
              What’s Included in CEDEXX Mental Wellness:
            </p>
            <ul style="margin:0;padding-left:18px;color:#e2e8f0;font-size:14px;line-height:1.75;">
              <li><strong style="color:#ffffff;">Unlimited Access to Licensed Therapists &amp; Counselors:</strong> $0 additional session fees for licensed therapists and counselors.</li>
              <li><strong style="color:#ffffff;">Individual, Couples &amp; Family Counseling:</strong> Support for anxiety, depression, workplace stress, grief &amp; loss, and relationship challenges.</li>
              <li><strong style="color:#ffffff;">24/7 Crisis Support Line:</strong> Immediate emotional support whenever you or a loved one need someone to talk to.</li>
              <li><strong style="color:#ffffff;">Multilingual Mental Health Professionals:</strong> Speak with compassionate providers from the privacy of home.</li>
              <li><strong style="color:#ffffff;">Plus Everything in CareNow™ ($26.99/mo Bundle):</strong> Includes 24/7 Virtual Urgent Care &amp; Pediatrics for up to 7 family members.</li>
            </ul>
          </div>

          <p style="margin:0;font-size:13px;color:#475569;">
            <em>Note on Specialty Care:</em> If you ever need a Psychiatrist or Psychologist appointment, members also receive transparent self-pay rates typically ~50% below market pricing, always shown upfront with zero hidden fees.
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

Following up on my last note—true family health cares for both physical and emotional well-being. Normally, a single private therapy session costs $150 to $250+ per hour.

With our Best-Value Bundle — CareNow™ + Mental Wellness ($26.99/month) — you get 24/7 Urgent Care PLUS full Mental Wellness for just $8 more per month:

- Unlimited Access to Licensed Therapists & Counselors ($0 additional session fees)
- Individual Therapy & Family Counseling (anxiety, depression, stress, grief, relationships)
- 24/7 Crisis Support Line & Multilingual Professionals
- Everything in CareNow™ included (24/7 Urgent Care for up to 7 family members)
- Or choose standalone Mental Wellness for $18.99/month

Start CareNow + Mental Wellness ($26.99/mo): ${ENROLL_URL}

With intention & care,
Daisy Gonzalez | Founder & CEO, CEDEXX
401 69th St, Miami Beach, FL 33141
(754) 432-2201 | daisy@cedexx.net
Unsubscribe: Reply STOP or email daisy@cedexx.net with subject "Unsubscribe".

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911 immediately.`,
  },

  // ─── FAMILY EMAIL 3: DAY 12 — CARECOMPLETE™ PRIMARY CARE, $0 LABS & 237+ $0 MEDICATIONS ───
  {
    track: 'family',
    step: 3,
    id: 'family-3-carecomplete-labs-meds',
    title: 'Email 3: Dedicated Family Primary Care + $0 Annual Labs + 237 Medications at $0 Cost',
    cadenceLabel: 'Week 3 / Day 12 (6 Days Later — Monday/Tuesday 9:30 AM EST)',
    recommendedDelayDays: 6,
    angle: 'Complete Medical Home — Dedicated PCP, $0 Lab Panel, $0 Acute/Chronic Medications, Dermatology & GLP-1 Access',
    subject: 'Your own Primary Care Doctor + $0 annual labs + 237 medications at $0 cost',
    altSubject: 'Inside CareComplete™: Complete Primary Care, Urgent Care, Therapy & $0 Meds for your family',
    preheader: 'See everything included in CareComplete™ ($34.99/mo Individual | $52.99/mo Family for up to 7 members).',
    ctaLabel: 'See CareComplete™ Family Benefits',
    ctaUrl: PRICING_URL,
    summary: 'Deep-dives into CEDEXX’s flagship CareComplete™ ($34.99/mo Individual) and CareComplete Family™ ($52.99/mo for up to 7 members)—spotlighting the Dedicated Primary Care Physician for EVERY family member, $0 Annual Wellness Lab Panel, 37 acute + 200+ chronic medications at $0 cost, Virtual Dermatology, and Care Navigation.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      return wrapBrandedEmail({
        preheader: 'See everything included in CareComplete™ ($34.99/mo Individual | $52.99/mo Family for up to 7 members).',
        badge: 'Family Series 3 of 5 · Complete Primary Care, $0 Labs & $0 Meds',
        headline: 'What if every member of your family had their own Primary Care Doctor, $0 annual labs, and $0 common prescriptions?',
        ctaLabel: 'Explore CareComplete™ ($34.99 Individual | $52.99 Family)',
        ctaUrl: ENROLL_URL,
        secondaryCtaLabel: 'Compare All 5 Plans',
        secondaryCtaUrl: PRICING_URL,
        psText: 'For a family of up to 7 members, CareComplete Family™ ($52.99/month) works out to just ~$7.57 per person per month for Primary Care, Urgent Care, Mental Wellness, Annual Labs, and Prescription Coverage.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            Many families tell us they don’t just want urgent care when someone gets sick—they want a <strong>consistent Primary Care Doctor</strong> who knows their health history, manages chronic conditions, orders annual bloodwork, and keeps prescriptions affordable.
          </p>
          <p style="margin:0 0 16px 0;">
            That is why we built <strong>CareComplete™ ($34.99/mo Individual)</strong> and <strong>CareComplete Family™ ($52.99/mo for up to 7 household members)</strong>. Here is what your family unlocks:
          </p>

          <div style="background-color:#f8fafc;border:1px solid #cbd5e1;border-radius:14px;padding:20px 22px;margin:18px 0;">
            <p style="margin:0 0 12px 0;font-weight:800;color:#050249;font-size:14px;text-transform:uppercase;letter-spacing:0.5px;">
              6 High-Value Benefits Inside CareComplete™:
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px;color:#334155;line-height:1.65;">
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#050249;font-weight:900;">1.</td>
                <td style="padding-bottom:10px;"><strong>Dedicated Virtual Primary Care Physician (PCP):</strong> Every covered family member gets their own personal Primary Care Doctor with unlimited virtual visits.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#050249;font-weight:900;">2.</td>
                <td style="padding-bottom:10px;"><strong>Annual Wellness Exam &amp; Lab Panel at $0 Cost:</strong> Preventive annual checkups and annual wellness blood lab panel included at $0 cost.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#050249;font-weight:900;">3.</td>
                <td style="padding-bottom:10px;"><strong>$0 Prescription Programs (237+ Medications):</strong> Includes <strong>37 common acute-care medications at $0 cost</strong> (Basic Program) PLUS <strong>over 200 chronic-care medications at $0 cost</strong> (Enhanced Program).</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#050249;font-weight:900;">4.</td>
                <td style="padding-bottom:10px;"><strong>Everything in CareNow™ + Mental Wellness Included:</strong> 24/7 Urgent Care, Pediatrics, AND Unlimited Licensed Therapists &amp; Family Counseling.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#050249;font-weight:900;">5.</td>
                <td style="padding-bottom:10px;"><strong>Virtual Dermatology &amp; Chronic Care Management:</strong> Skin evaluations plus ongoing care for asthma, blood pressure, diabetes, and more.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="color:#050249;font-weight:900;">6.</td>
                <td><strong>Care Navigation &amp; Medical Weight Management:</strong> Dedicated Wellness Advocate, reduced-cost diagnostics, and clinician-guided GLP-1 weight management options at a fraction of retail pricing.</td>
              </tr>
            </table>
          </div>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

Many families want more than urgent care when someone gets sick—they want a consistent Primary Care Doctor, annual bloodwork, and affordable prescriptions.

With CareComplete™ ($34.99/mo Individual) and CareComplete Family™ ($52.99/mo for up to 7 household members), here is what your family unlocks:

1. Dedicated Virtual Primary Care Physician (PCP) for every covered family member with unlimited virtual visits
2. Annual Wellness Exam & Annual Wellness Lab Panel at $0 Cost
3. $0 Prescription Programs: 37 common acute-care medications at $0 cost + over 200 chronic-care medications at $0 cost
4. Everything in CareNow™ (24/7 Urgent Care) + Everything in Mental Wellness (Unlimited Licensed Therapists)
5. Virtual Dermatology & Chronic Condition Management (asthma, hypertension, diabetes)
6. Dedicated Wellness Advocate, Care Navigation & Clinician-Guided GLP-1 Weight Management options

Explore CareComplete™ ($34.99 Individual | $52.99 Family): ${ENROLL_URL}

With intention & care,
Daisy Gonzalez | Founder & CEO, CEDEXX
401 69th St, Miami Beach, FL 33141
(754) 432-2201 | daisy@cedexx.net
Unsubscribe: Reply STOP or email daisy@cedexx.net with subject "Unsubscribe".

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911 immediately.`,
  },

  // ─── FAMILY EMAIL 4: DAY 18 — SIDE-BY-SIDE PLAN GUIDE & HOW EASY IT IS TO USE ───
  {
    track: 'family',
    step: 4,
    id: 'family-4-plan-comparison-how-it-works',
    title: 'Email 4: Which CEDEXX Plan Fits Your Family Best? (Simple 60-Second Guide)',
    cadenceLabel: 'Week 4 / Day 18 (6 Days Later — Monday/Tuesday 10:00 AM EST)',
    recommendedDelayDays: 6,
    angle: 'Clarity & Simplicity — Side-by-Side Comparison of All 5 Plans + Simple 24–48h Setup & Phone-Number Member ID',
    subject: 'Which CEDEXX plan fits your household best? (Quick side-by-side guide)',
    altSubject: 'How CEDEXX works: Simple plans from $18.99/mo + your phone number is your Member ID',
    preheader: 'Compare all 5 plans at a glance and see how easy it is to activate your Lyric Health app in 24–48 hours.',
    ctaLabel: 'Choose Your Family’s Plan in 2 Minutes',
    ctaUrl: ENROLL_URL,
    summary: 'Gives families a crystal-clear side-by-side comparison of all 5 plans ($18.99 to $52.99/mo) and demystifies how it works: 2-minute online signup, 24–48 hour Lyric Health activation, and using your 10-digit phone number as your Member ID.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      return wrapBrandedEmail({
        preheader: 'Compare all 5 plans at a glance and see how easy it is to activate your Lyric Health app in 24–48 hours.',
        badge: 'Family Series 4 of 5 · Simple Plan Guide & How It Works',
        headline: 'No confusing insurance jargon—just 5 clear options built around your family.',
        ctaLabel: 'Select Your Plan & Enroll Online',
        ctaUrl: ENROLL_URL,
        secondaryCtaLabel: 'Read Common Questions (FAQ)',
        secondaryCtaUrl: `${CEDEXX_URL}/faq`,
        psText: 'Already have health insurance with a high deductible? CEDEXX works alongside your existing plan so you can use $0-copay virtual care first and avoid $200+ clinic bills.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            Healthcare shouldn’t require a magnifying glass to understand. Whether you are a solo freelancer, a couple, or a household of seven, here is a clear look at all 5 <strong>CEDEXX</strong> memberships:
          </p>

          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;margin:16px 0 20px 0;font-size:13px;">
            <tr style="background-color:#050249;color:#ffffff;font-weight:800;text-align:left;">
              <td style="padding:10px 12px;">Plan</td>
              <td style="padding:10px 12px;">Monthly</td>
              <td style="padding:10px 12px;">Who &amp; What It Covers</td>
            </tr>
            <tr style="background-color:#ffffff;border-bottom:1px solid #e2e8f0;">
              <td style="padding:10px 12px;font-weight:800;color:#050249;">CareNow™</td>
              <td style="padding:10px 12px;font-weight:800;color:#050249;">$18.99/mo</td>
              <td style="padding:10px 12px;color:#334155;"><strong>Up to 7 Family Members:</strong> 24/7 Urgent Care, Pediatrics, RX &amp; School/Work Notes ($0 visit fee)</td>
            </tr>
            <tr style="background-color:#f0fdf9;border-bottom:1px solid #e2e8f0;">
              <td style="padding:10px 12px;font-weight:800;color:#050249;">CareNow + Mental ⭐</td>
              <td style="padding:10px 12px;font-weight:800;color:#0d9488;">$26.99/mo</td>
              <td style="padding:10px 12px;color:#334155;"><strong>Best Value (Up to 7 Members):</strong> Everything in CareNow™ + Unlimited Licensed Therapists &amp; Family Counseling</td>
            </tr>
            <tr style="background-color:#ffffff;border-bottom:1px solid #e2e8f0;">
              <td style="padding:10px 12px;font-weight:800;color:#050249;">Mental Wellness</td>
              <td style="padding:10px 12px;font-weight:800;color:#050249;">$18.99/mo</td>
              <td style="padding:10px 12px;color:#334155;"><strong>Behavioral Health &amp; Therapy:</strong> Unlimited Licensed Therapists, Family Counseling &amp; 24/7 Crisis Line</td>
            </tr>
            <tr style="background-color:#f8fafc;border-bottom:1px solid #e2e8f0;">
              <td style="padding:10px 12px;font-weight:800;color:#050249;">CareComplete™</td>
              <td style="padding:10px 12px;font-weight:800;color:#050249;">$34.99/mo</td>
              <td style="padding:10px 12px;color:#334155;"><strong>Individual Complete Care:</strong> Dedicated Primary Care Doctor + Urgent Care + Mental Health + $0 Annual Labs + 237 $0 Meds</td>
            </tr>
            <tr style="background-color:#ffffff;">
              <td style="padding:10px 12px;font-weight:800;color:#050249;">CareComplete Family™</td>
              <td style="padding:10px 12px;font-weight:800;color:#050249;">$52.99/mo</td>
              <td style="padding:10px 12px;color:#334155;"><strong>Whole Family (Up to 7 Members):</strong> Dedicated Primary Care Doctor for EVERY member + Urgent Care + Therapy + $0 Labs + 237 $0 Meds</td>
            </tr>
          </table>

          <div style="background-color:#f8fafc;border-left:4px solid #050249;padding:14px 18px;border-radius:0 10px 10px 0;">
            <p style="margin:0 0 6px 0;font-weight:800;color:#050249;font-size:13px;text-transform:uppercase;">
              How Enrollment &amp; Activation Works (3 Simple Steps):
            </p>
            <p style="margin:0 0 4px 0;font-size:13px;color:#334155;"><strong>1. Enroll in 2 Minutes:</strong> Choose your plan at <a href="${ENROLL_URL}" style="color:#050249;font-weight:700;">cedexx.net/enroll</a>—you’ll receive an instant receipt from support@cedexx.net.</p>
            <p style="margin:0 0 4px 0;font-size:13px;color:#334155;"><strong>2. 24–48 Hour Lyric Health Activation:</strong> Within 24 to 48 hours, Lyric Health activates your account and emails setup instructions from <em>noreply@getlyric.com</em>.</p>
            <p style="margin:0;font-size:13px;color:#334155;"><strong>3. No Plastic Cards Needed:</strong> Your 10-digit phone number is your Member ID, and you can add your spouse and children right inside the Lyric Health app.</p>
          </div>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

Here is a quick side-by-side guide to all 5 CEDEXX plans (powered by Lyric Health) with $0 visit fees and no insurance required:

1. CareNow™ ($18.99/mo — Up to 7 Family Members): 24/7 Virtual Urgent Care, Pediatrics, Prescriptions & School/Work Notes.
2. CareNow + Mental Wellness ($26.99/mo — Best Value, Up to 7 Members): Everything in CareNow™ + Unlimited Licensed Therapists & Family Counseling.
3. Mental Wellness ($18.99/mo): Unlimited Licensed Therapists, Family Counseling & 24/7 Crisis Support Line.
4. CareComplete™ ($34.99/mo — Individual): Dedicated Primary Care Doctor + Urgent Care + Mental Health + $0 Annual Labs + 237 Medications at $0 cost + Dermatology.
5. CareComplete Family™ ($52.99/mo — Up to 7 Family Members): Dedicated Primary Care Doctor for EVERY family member + Urgent Care + Therapy + $0 Annual Labs + 237 Medications at $0 cost.

How It Works:
- Step 1: Enroll at ${ENROLL_URL} and receive an immediate receipt.
- Step 2: Within 24–48 hours, Lyric Health activates your membership and emails login instructions.
- Step 3: Your 10-digit phone number is your Member ID—no plastic insurance cards needed.

With intention & care,
Daisy Gonzalez | Founder & CEO, CEDEXX
401 69th St, Miami Beach, FL 33141
(754) 432-2201 | daisy@cedexx.net
Unsubscribe: Reply STOP or email daisy@cedexx.net with subject "Unsubscribe".

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911 immediately.`,
  },

  // ─── FAMILY EMAIL 5: DAY 25 — PERSONAL INVITATION FROM FOUNDER DAISY GONZALEZ ───
  {
    track: 'family',
    step: 5,
    id: 'family-5-founder-invitation-peace-of-mind',
    title: 'Email 5: Peace of Mind Before the Next Sick Day (Personal Note from Daisy)',
    cadenceLabel: 'Week 5 / Day 25 (7 Days Later — Tuesday 9:30 AM EST)',
    recommendedDelayDays: 7,
    angle: 'Warm Founder Close — Don’t Wait for an Emergency to Set Up Your Family’s 24–48h Account Activation',
    subject: 'Before the next unexpected sick day hits your household...',
    altSubject: 'A personal note from CEDEXX Founder Daisy Gonzalez (+ how we can help)',
    preheader: 'Because Lyric Health account activation takes 24–48 hours, setting up your family plan before someone gets sick gives you instant peace of mind.',
    ctaLabel: 'Activate Your Family’s Peace of Mind Today',
    ctaUrl: ENROLL_URL,
    summary: 'Warm final check-in from Founder Daisy Gonzalez reminding families why enrolling BEFORE a sick day matters (since Lyric Health account provisioning takes 24–48 hours), reiterating zero contracts/cancel anytime, and inviting a direct reply or phone call if they have any questions.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      return wrapBrandedEmail({
        preheader: 'Because Lyric Health account activation takes 24–48 hours, setting up your family plan before someone gets sick gives you instant peace of mind.',
        badge: 'Family Series 5 of 5 · A Personal Note from Our Founder',
        headline: 'The best time to have a family doctor in your pocket is before someone wakes up sick.',
        ctaLabel: 'Enroll Your Household Today',
        ctaUrl: ENROLL_URL,
        secondaryCtaLabel: 'Call Us: (754) 432-2201',
        secondaryCtaUrl: 'tel:7544322201',
        psText: 'Also looking to bring CEDEXX to your workplace, school, church, or apartment community? Reply "PARTNER" and I will personally send you our custom group options.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            I started <strong>CEDEXX</strong> because I believe every family deserves dependable, compassionate healthcare—for body, mind, and spirit—without worrying whether a doctor’s visit will break the monthly budget.
          </p>
          <p style="margin:0 0 14px 0;">
            One important tip I always share with parents: <strong>Lyric Health account provisioning takes 24 to 48 hours after you enroll.</strong> Setting up your membership <em>before</em> a midnight fever or sinus infection hits means your family’s account is already active and ready the moment you need a doctor.
          </p>

          <div style="background-color:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:18px 20px;margin:18px 0;">
            <p style="margin:0 0 8px 0;font-size:14px;color:#050249;"><strong>✓ Plans Start at Just $18.99/mo:</strong> Covering up to 7 household members for 24/7 Urgent Care.</p>
            <p style="margin:0 0 8px 0;font-size:14px;color:#050249;"><strong>✓ Zero Visit Fees, Zero Co-Pays, Zero Contracts:</strong> Stay only as long as your family loves the care. Cancel anytime with no fees.</p>
            <p style="margin:0;font-size:14px;color:#050249;"><strong>✓ Real Human Support:</strong> Have a question about which plan fits your family? Reply to this email or call our desk at <strong>(754) 432-2201</strong>.</p>
          </div>

          <p style="margin:0;">
            <em>"Beloved, I pray that you may prosper in all things and be in health, just as your soul prospers." (3 John 1:2)</em><br/><br/>
            We would be honored to connect you and your loved ones to dependable virtual care through our Lyric Health provider network whenever you are ready.
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

I started CEDEXX because I believe every family deserves dependable, compassionate healthcare—for body, mind, and spirit—without worrying whether a doctor's visit will break the monthly budget.

One important tip I always share with families: Lyric Health account activation takes 24 to 48 hours after enrollment. Setting up your membership BEFORE a sick day hits means your account is already active the moment you need a doctor.

- Plans start at $18.99/mo for up to 7 family members (CareNow™), $26.99/mo with Mental Wellness, or $52.99/mo for CareComplete Family™ Primary Care + $0 Labs + 237 $0 Medications.
- $0 visit fees, $0 co-pays, no insurance needed, and cancel anytime with zero fees.
- Have questions? Reply directly to this email or call us at (754) 432-2201.

Enroll Your Household Today: ${ENROLL_URL}

With intention & care,
Daisy Gonzalez | Founder & CEO, CEDEXX
401 69th St, Miami Beach, FL 33141
(754) 432-2201 | daisy@cedexx.net
Unsubscribe: Reply STOP or email daisy@cedexx.net with subject "Unsubscribe".

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911 immediately.`,
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// TRACK 2: 5-EMAIL B2B INSTITUTIONAL, WORKFORCE & COMMUNITY SEQUENCE
// Y Combinator High-Reply Personal Founder Format (5-6 sentences, 1-screen mobile,
// plain-English opening sentence, immediate proof, and low-friction reply ask)
// ═══════════════════════════════════════════════════════════════════════════
export const B2B_CAMPAIGN_SEQUENCE: CampaignTemplate[] = [
  // ─── B2B EMAIL 1: DAY 1 — Y COMBINATOR 5-SENTENCE FOUNDER INTRO ───
  {
    track: 'b2b',
    step: 1,
    id: 'campaign-1-executive-intro',
    title: 'Email 1 (YC 5-Sentence Format): Plain-English Context + Lyric Proof + Low-Friction Ask',
    cadenceLabel: 'Day 1 (9:30 AM EST)',
    recommendedDelayDays: 0,
    angle: 'Y Combinator Cold Email Formula — Clear Context in Sentence 1, Immediate Proof, Low-Friction Reply Ask',
    subject: '24/7 $0-copay family doctor benefit for your community?',
    altSubject: 'covering up to 7 family members per home ($0 visit fees)',
    preheader: 'We help residential communities, nonprofits, and employers give every household 24/7 virtual doctors and therapy with $0 visit fees.',
    ctaLabel: 'See 60-Second Partner Overview',
    ctaUrl: PARTNER_URL,
    summary: 'Follows the Y Combinator cold email formula: 5 sentences total, starts with plain-English context in sentence 1 (no fluff), shows immediate proof (Lyric Health nationwide network + up to 7 family members covered from $18.99/mo + $0 budget option), and ends with a low-friction reply ask.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      const org = orgMentionFor(r, 'your community');
      return wrapYCFounderEmail({
        preheader: 'We help residential communities, nonprofits, and employers give every household 24/7 virtual doctors and therapy with $0 visit fees.',
        psText: 'Even if you have zero budget allocated right now, we can set up a 100% voluntary resident/member perk link at $0 cost to your board.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            I’m the founder of <strong>CEDEXX</strong>—we help residential communities, associations, and nonprofits give every household 24/7 virtual urgent care, pediatrics, and licensed mental health therapy with <strong>$0 visit fees and $0 copays</strong>.
          </p>
          <p style="margin:0 0 14px 0;">
            Powered by <strong>Lyric Health’s</strong> nationwide physician network, a single membership starting at <strong>$18.99/month</strong> covers <strong>up to 7 family members in one home</strong> with no insurance required (saving families $150–$300+ every time someone wakes up sick).
          </p>
          <p style="margin:0 0 14px 0;">
            We can roll this out for <strong>${org}</strong> either as a group-sponsored benefit or as a <strong>$0-cost voluntary community perk</strong> where we handle 100% of the enrollment and bilingual member support.
          </p>
          <p style="margin:0;">
            <strong>Are you the right person to send a 1-page overview to, or is there someone else on your team I should reach out to?</strong>
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

I’m the founder of CEDEXX—we help residential communities, associations, and nonprofits give every household 24/7 virtual urgent care, pediatrics, and licensed mental health therapy with $0 visit fees and $0 copays.

Powered by Lyric Health’s nationwide physician network, a single membership starting at $18.99/month covers up to 7 family members in one home with no insurance required (saving families $150–$300+ every time someone wakes up sick).

We can roll this out for ${orgMentionFor(r, 'your community')} either as a group-sponsored benefit or as a $0-cost voluntary community perk where we handle 100% of the enrollment and bilingual member support.

Are you the right person to send a 1-page overview to, or is there someone else on your team I should reach out to?

Best,
Daisy Gonzalez | Founder & CEO, CEDEXX (Powered by Lyric Health)
(754) 432-2201 | daisy@cedexx.net | ${PARTNER_URL}

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911.`,
  },

  // ─── B2B EMAIL 2: DAY 5 — 4-SENTENCE VALUE FOLLOW-UP ───
  {
    track: 'b2b',
    step: 2,
    id: 'campaign-2-ecosystems-scale',
    title: 'Email 2 (YC Short Follow-Up): How Zero-Admin Rollout Works for Families',
    cadenceLabel: 'Day 5 (4 Days Later — 10:00 AM EST)',
    recommendedDelayDays: 4,
    angle: 'Y Combinator Short Follow-Up — Zero Admin Burden + 3 Concrete Proof Points',
    subject: 'Re: 24/7 $0-copay family doctor benefit for your community?',
    altSubject: 'quick question on resident / family wellness perks',
    preheader: 'Quick follow-up on how organizations roll out 24/7 Lyric Health family care with zero admin work.',
    ctaLabel: 'View Partner Options',
    ctaUrl: `${CEDEXX_URL}/partners`,
    summary: 'Short 4-sentence YC follow-up explaining how organizations launch CEDEXX with zero administrative workload.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      const org = orgMentionFor(r, 'your community');
      return wrapYCFounderEmail({
        preheader: 'Quick follow-up on how organizations roll out 24/7 Lyric Health family care with zero admin work.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            Following up quickly on my last note—the #1 question boards and community leaders ask us is whether offering <strong>CEDEXX</strong> creates extra administrative work for their team.
          </p>
          <p style="margin:0 0 14px 0;">
            It takes <strong>zero admin time</strong>: we provide a custom digital enrollment flyer for <strong>${org}</strong>, Lyric Health activates each family’s app within 24–48 hours using their 10-digit phone number as their Member ID, and our bilingual desk at <strong>(754) 432-2201</strong> handles all member questions.
          </p>
          <p style="margin:0;">
            <strong>Worth sending over a 1-page sample flyer so you can see how it looks for your families?</strong>
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

Following up quickly on my last note—the #1 question boards and community leaders ask us is whether offering CEDEXX creates extra administrative work for their team.

It takes zero admin time: we provide a custom digital enrollment flyer for ${orgMentionFor(r, 'your community')}, Lyric Health activates each family’s app within 24–48 hours using their 10-digit phone number as their Member ID, and our bilingual desk at (754) 432-2201 handles all member questions.

Worth sending over a 1-page sample flyer so you can see how it looks for your families?

Best,
Daisy Gonzalez | Founder & CEO, CEDEXX (Powered by Lyric Health)
(754) 432-2201 | daisy@cedexx.net | ${CEDEXX_URL}/partners

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911.`,
  },

  // ─── B2B EMAIL 3: DAY 10 — THE MATH IN 4 SENTENCES ───
  {
    track: 'b2b',
    step: 3,
    id: 'campaign-3-roi-volume-pricing',
    title: 'Email 3 (YC Proof & Math): $220 Urgent Care Visit vs. $18.99/mo for 7 Family Members',
    cadenceLabel: 'Day 10 (5 Days Later — 9:30 AM EST)',
    recommendedDelayDays: 5,
    angle: 'Y Combinator Proof Email — Simple Side-by-Side Math & Volume Discount Offer',
    subject: '$220 walk-in clinic bill vs. $18.99/mo for all 7 family members',
    altSubject: 'custom group pricing vs. $0-budget voluntary rollout',
    preheader: 'One avoided urgent care visit pays for nearly a full year of 24/7 family coverage.',
    ctaLabel: 'See Group & Voluntary Options',
    ctaUrl: PARTNER_URL,
    summary: 'Presents the simple math in 4 sentences: 1 urgent care visit costs $220+ vs. $18.99/mo for up to 7 family members (or custom volume pricing).',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      const org = orgMentionFor(r, 'your organization');
      return wrapYCFounderEmail({
        preheader: 'One avoided urgent care visit pays for nearly a full year of 24/7 family coverage.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            Here is the simple math behind why families love <strong>CEDEXX</strong>: a single walk-in urgent care visit for a child’s ear infection or flu costs <strong>$180 to $250+</strong> out of pocket.
          </p>
          <p style="margin:0 0 14px 0;">
            With our Lyric Health-powered memberships, households get <strong>unlimited $0-copay 24/7 Urgent Care for up to 7 family members at $18.99/mo</strong>, Unlimited Therapy at <strong>$26.99/mo</strong>, or Dedicated Primary Care + <strong>$0 Annual Labs + 237 $0 Medications</strong> on CareComplete™—with deeper volume discounts for groups.
          </p>
          <p style="margin:0;">
            <strong>Open to me sharing our 1-page group rate card for ${org}, or would a $0-budget voluntary discount link be a better fit?</strong>
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

Here is the simple math behind why families love CEDEXX: a single walk-in urgent care visit for a child’s ear infection or flu costs $180 to $250+ out of pocket.

With our Lyric Health-powered memberships, households get unlimited $0-copay 24/7 Urgent Care for up to 7 family members at $18.99/mo, Unlimited Therapy at $26.99/mo, or Dedicated Primary Care + $0 Annual Labs + 237 $0 Medications on CareComplete™—with deeper volume discounts for groups.

Open to me sharing our 1-page group rate card for ${orgMentionFor(r, 'your organization')}, or would a $0-budget voluntary discount link be a better fit?

Best,
Daisy Gonzalez | Founder & CEO, CEDEXX (Powered by Lyric Health)
(754) 432-2201 | daisy@cedexx.net | ${PARTNER_URL}

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911.`,
  },

  // ─── B2B EMAIL 4: DAY 16 — 4-SENTENCE SOCIAL PROOF / TURNKEY NOTE ───
  {
    track: 'b2b',
    step: 4,
    id: 'campaign-4-turnkey-rollout',
    title: 'Email 4 (YC Turnkey Proof): How Communities Launch in 48 Hours',
    cadenceLabel: 'Day 16 (6 Days Later — 10:00 AM EST)',
    recommendedDelayDays: 6,
    angle: 'Y Combinator Speed & Simplicity — 48-Hour Launch with Co-Branded Flyers',
    subject: 'launching a $0-cost family healthcare perk in 48 hours',
    altSubject: 'co-branded English & Spanish family wellness flyer for your group',
    preheader: 'We prepare your co-branded English & Spanish flyer so families can enroll in 2 minutes.',
    ctaLabel: 'Request Sample Co-Branded Flyer',
    ctaUrl: PARTNER_URL,
    summary: 'Short 4-sentence note highlighting how fast communities launch using co-branded English & Spanish flyers.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      const org = orgMentionFor(r, 'your community');
      return wrapYCFounderEmail({
        preheader: 'We prepare your co-branded English & Spanish flyer so families can enroll in 2 minutes.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            If you want to offer a tangible new wellness benefit to families in <strong>${org}</strong> this month without touching your budget, we can set up a dedicated partner link in 48 hours.
          </p>
          <p style="margin:0 0 14px 0;">
            We design the co-branded English &amp; Spanish digital flyer for your newsletter or resident portal, and families can enroll their household (up to 7 members) in 2 minutes for 24/7 Lyric Health doctors and mental wellness.
          </p>
          <p style="margin:0;">
            <strong>Would you like me to mock up a free co-branded flyer for ${org} so you can share it with your board?</strong>
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

If you want to offer a tangible new wellness benefit to families in ${orgMentionFor(r, 'your community')} this month without touching your budget, we can set up a dedicated partner link in 48 hours.

We design the co-branded English & Spanish digital flyer for your newsletter or resident portal, and families can enroll their household (up to 7 members) in 2 minutes for 24/7 Lyric Health doctors and mental wellness.

Would you like me to mock up a free co-branded flyer for ${orgMentionFor(r, 'your community')} so you can share it with your board?

Best,
Daisy Gonzalez | Founder & CEO, CEDEXX (Powered by Lyric Health)
(754) 432-2201 | daisy@cedexx.net | ${PARTNER_URL}

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911.`,
  },

  // ─── B2B EMAIL 5: DAY 22 — YC POLITE LAST NOTE ("1, 2, OR 3") ───
  {
    track: 'b2b',
    step: 5,
    id: 'campaign-5-pilot-close',
    title: 'Email 5 (YC Final Check-In): Ultra-Short 1, 2, or 3 Close',
    cadenceLabel: 'Day 22 (6 Days Later — 9:30 AM EST)',
    recommendedDelayDays: 6,
    angle: 'Y Combinator Final Follow-Up — Polite, Non-Desperate 1-Word Reply Check-In',
    subject: 'last quick note from Daisy @ CEDEXX',
    altSubject: 'should I close your file for now, or send the 1-page overview?',
    preheader: 'Last quick check-in on 24/7 family telehealth for your community—no worries at all if timing isn’t right.',
    ctaLabel: 'Request 1-Page Overview',
    ctaUrl: PARTNER_URL,
    summary: 'Follows YC’s rule ("follow up a few times without sounding desperate"): 4 sentences, polite close with a 1-number reply.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      const org = orgMentionFor(r, 'your community');
      return wrapYCFounderEmail({
        preheader: 'Last quick check-in on 24/7 family telehealth for your community—no worries at all if timing isn’t right.',
        bodyHtml: `
          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            I know your inbox is busy, so this is my last follow-up regarding <strong>CEDEXX’s</strong> $0-copay 24/7 virtual doctor and mental wellness memberships for families in <strong>${org}</strong>.
          </p>
          <p style="margin:0 0 14px 0;">
            If this is ever helpful for your residents, members, or staff (covering up to 7 family members per home from $18.99/mo via Lyric Health), just reply with <strong>"1"</strong> for our 1-page overview, <strong>"2"</strong> for a $0-budget community discount link, or <strong>"3"</strong> if I should check back next quarter.
          </p>
          <p style="margin:0;">
            Either way, thank you for the work you do for your community!
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

I know your inbox is busy, so this is my last follow-up regarding CEDEXX’s $0-copay 24/7 virtual doctor and mental wellness memberships for families in ${orgMentionFor(r, 'your community')}.

If this is ever helpful for your residents, members, or staff (covering up to 7 family members per home from $18.99/mo via Lyric Health), just reply with "1" for our 1-page overview, "2" for a $0-budget community discount link, or "3" if I should check back next quarter.

Either way, thank you for the work you do for your community!

Best,
Daisy Gonzalez | Founder & CEO, CEDEXX (Powered by Lyric Health)
(754) 432-2201 | daisy@cedexx.net | ${PARTNER_URL}

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911.`,
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// TRACK 3: WELLNESS & BLOG NEWSLETTER BROADCASTS
// Shareable founder wellness initiatives & blog editions for families/subscribers
// ═══════════════════════════════════════════════════════════════════════════
const BLOG_DECEMBER_URL = `${CEDEXX_URL}/blog?edition=december-2026`;
const BLOG_DECEMBER_IMAGE_URL = `${CEDEXX_URL}/images/december-mind-renewal.jpg`;
const MENTAL_WELLNESS_ENROLL_URL = `${ENROLL_URL}?plan=carenow-mental`;

export const WELLNESS_CAMPAIGN_SEQUENCE: CampaignTemplate[] = [
  {
    track: 'wellness',
    step: 1,
    id: 'wellness-december-mind-renewal',
    title: 'December Mind Renewal Challenge: 21 Days to a More Positive Mindset',
    cadenceLabel: 'December / Year-End Newsletter Broadcast',
    recommendedDelayDays: 0,
    angle: 'Founder Mental Wellness Initiative — Negativity Bias, Neuroplasticity & 4 Daily Journal Habits (10–15 min/day)',
    subject: '21 Days to a More Positive Mindset (Join Daisy’s Mind Renewal Challenge)',
    altSubject: 'Give the good in your life equal attention — our 21-Day Mind Renewal Guide',
    preheader: 'Just 10–15 minutes a day with a notebook: 4 simple neuroplasticity habits you can start tonight.',
    ctaLabel: 'Read the Full 21-Day Challenge Guide',
    ctaUrl: BLOG_DECEMBER_URL,
    summary: 'Editorial newsletter announcing CEDEXX Founder Daisy Gonzalez’s 21-Day December Mind Renewal Challenge with exercises 1–4, neuroplasticity context, and $0-copay Mental Wellness membership CTA.',
    buildHtml: (r) => {
      const greeting = greetingFor(r);
      return wrapBrandedEmail({
        preheader: 'Just 10–15 minutes a day with a notebook: 4 simple neuroplasticity habits you can start tonight.',
        badge: 'A CEDEXX Mental Wellness Initiative · 21-Day Challenge',
        headline: 'What if you gave the good in your life as much attention as the difficult things?',
        ctaLabel: 'Read the Full 21-Day Challenge Guide',
        ctaUrl: BLOG_DECEMBER_URL,
        secondaryCtaLabel: 'Explore CEDEXX Mental Wellness ($0 Therapy Visits)',
        secondaryCtaUrl: MENTAL_WELLNESS_ENROLL_URL,
        psText: 'Our founder, Daisy Gonzalez, is completing this 21-day practice alongside you—start Day 1 tonight and forward this guide to someone you care about!',
        bodyHtml: `
          <div style="margin:0 0 18px 0;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">
            <img src="${BLOG_DECEMBER_IMAGE_URL}" alt="The December Mind Renewal Challenge — Open journal and mug beside winter window" width="528" style="display:block;width:100%;max-width:528px;height:auto;border:0;" />
          </div>

          <p style="margin:0 0 14px 0;">${greeting}</p>
          <p style="margin:0 0 14px 0;">
            As we close out the year, it is easy for disappointments, mistakes, or exhausting conversations to come to mind faster than the good moments do. Psychologists call that natural pull <strong>negativity bias</strong>—our brains simply give more attention to painful experiences than positive ones.
          </p>
          <p style="margin:0 0 16px 0;">
            But here is the encouraging truth: through <strong>neuroplasticity</strong>, our brains can adapt and build new thinking habits throughout life. That is why we launched <strong>The December Mind Renewal Challenge: 21 Days to a More Positive Mindset</strong>.
          </p>

          <div style="background-color:#050249;color:#ffffff;border-radius:14px;padding:20px 22px;margin:18px 0;">
            <p style="margin:0 0 12px 0;color:#23d9b0;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.9px;">
              Your Daily 21-Day Practice (10–15 Minutes &amp; a Notebook):
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:13.5px;color:#e2e8f0;line-height:1.6;">
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#23d9b0;font-weight:900;">1.</td>
                <td style="padding-bottom:10px;"><strong style="color:#ffffff;">The Positive Memory Rehearsal (5 min | Evening):</strong> Write down 3 good things from your day and spend 20–30 seconds mentally revisiting how each felt and why you are grateful for it.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#23d9b0;font-weight:900;">2.</td>
                <td style="padding-bottom:10px;"><strong style="color:#ffffff;">Thought Interruption &amp; Replacement (3 min | Anytime):</strong> Practice four quick steps—<em>Recognize &rarr; Separate &rarr; Reframe &rarr; Redirect</em>.</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="padding-bottom:10px;color:#23d9b0;font-weight:900;">3.</td>
                <td style="padding-bottom:10px;"><strong style="color:#ffffff;">Third-Person Identity Rewiring (3 min | Daily):</strong> Replace harsh self-talk with encouraging truths—or try your own name in the third person (e.g., <em>"Daisy is learning to recognize the good in her life."</em>).</td>
              </tr>
              <tr>
                <td valign="top" width="24" style="color:#23d9b0;font-weight:900;">4.</td>
                <td><strong style="color:#ffffff;">Morning Mental Priming (2 min | Before your phone):</strong> Ask 3 grounding questions and finish with your daily affirmation.</td>
              </tr>
            </table>
          </div>

          <div style="background-color:#f0fdf9;border-left:4px solid #23d9b0;padding:14px 18px;border-radius:0 12px 12px 0;margin:16px 0;">
            <p style="margin:0 0 4px 0;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;color:#0f766e;">
              Daily Morning Affirmation
            </p>
            <p style="margin:0;font-size:14.5px;font-weight:700;font-style:italic;color:#050249;line-height:1.5;">
              "Today, I will intentionally look for the good. I will not allow yesterday’s disappointments to overshadow today’s opportunities."
            </p>
          </div>

          <p style="margin:0;font-size:14px;color:#475569;">
            <strong>Want professional mental wellness support alongside your daily practice?</strong> CEDEXX connects individuals, couples, teens, and families (up to 7 members) with licensed virtual therapists and counselors at <strong>$0 additional therapy session fees</strong>, plus 24/7 crisis support—with plans starting at $18.99/mo.
          </p>
        `,
      });
    },
    buildPlainText: (r) => `${greetingFor(r)}

What if you made a commitment to give the good in your life as much attention as you've given the difficult things?

As we close out the year, disappointments and hard moments often come to mind faster than good memories—a natural tendency called negativity bias. Through neuroplasticity, however, our brains can adapt and build healthier thinking patterns at any stage of life.

That is why we launched The December Mind Renewal Challenge: 21 Days to a More Positive Mindset, and Founder Daisy Gonzalez is participating alongside you!

Your Daily 21-Day Practice (10-15 minutes a day with a notebook):
1. The Positive Memory Rehearsal (5 min | Evening): Write down 3 good things from your day and spend 20-30 seconds revisiting how each felt and why you are grateful.
2. The Thought Interruption & Replacement (3 min | Whenever needed): Recognize -> Separate -> Reframe -> Redirect.
3. Third-Person Identity Rewiring (3 min | Daily): Practice an encouraging internal conversation using your own name (e.g., "Daisy is learning to recognize the good in her life.").
4. Morning Mental Priming (2 min | Before checking your phone): Set your intention and finish with: "Today, I will intentionally look for the good. I will not allow yesterday's disappointments to overshadow today's opportunities."

Read the Full 21-Day Guide: ${BLOG_DECEMBER_URL}
Explore CEDEXX Mental Wellness ($0 Therapy Session Fees): ${MENTAL_WELLNESS_ENROLL_URL}

With intention & care,
Daisy Gonzalez | Founder & CEO, CEDEXX
401 69th St, Miami Beach, FL 33141
(754) 432-2201 | daisy@cedexx.net
Unsubscribe: Reply STOP or email daisy@cedexx.net with subject "Unsubscribe".

---
COMPLIANCE DISCLOSURE: CEDEXX is a technology and wellness membership platform, not a medical provider, doctor, or health insurance company. CEDEXX does not practice medicine, give medical advice, diagnose conditions, or prescribe medications. All clinical and behavioral health services are provided independently by licensed professionals in the Lyric Health network. For medical emergencies, call 911 immediately.`,
  },
];
