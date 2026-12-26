# AI Developer Upgrade Handoff — CEDEXX Website

## What Was Changed (Branch: `main`, Commit `2915597`)
- **Updated `index.html` & `seo/inject-schema.js`**:
  - Unified 50-state Lyric Health `$18.99–$52.99` `@graph` Schema.org JSON-LD.
  - Removed non-compliant/fake `aggregateRating` schema and duplicate `robots` meta tag.
  - Added HIPAA-safe PostHog funnel loader (no-op unless configured).

## Live Test Verification
- `https://cedexx.net`: HTTP `200`, `robots.txt` `200`, `llms.txt` `200`, `aggregateRating` removed (`0` occurrences).

## Developer Actions Needed
- If enabling analytics, set your PostHog key/host (or connect the live Railway Umami instance at `https://umami-production-92f6d421.up.railway.app` — default admin login should be changed first). Keep PHI/form inputs strictly excluded from tracking.


---

## Coordinated Portfolio Sync (`2026-12-26T20:59Z`) — Do Not Duplicate Work

- **Live Site & Health (Dec 26):** `https://www.cedexx.net/` returns `200 OK`.
- **Email / Campaign State:** Inbound/admin-only (`api/b2b-campaign.ts` is password-gated, Resend-only, fails closed — **never** use Brevo, which is permanently closed/banned). Zero outbound lead files or auto-campaigns running.
- **Resend Account 1 Health (Live Dec 26):** `cedexx.net` shows `2/5` delivered, **`3` old Dec 9–10 bounces** (`admin@unitecdesign.com`, `60%` of its 5 rows, `0` complaints). Per-domain breakers were added to **AI Dynamics** and **MBMB** senders so those stale `cedexx.net` bounces do not block clean `aidynamic.pro` / `medicalbillingmb.com` outreach while keeping account-wide complaint halts active.
- **Daily Monitoring:** Covered by `\Portfolio_4Brand_Monitor` (`Daily 8:00 AM ET`, hosted in `ai-dynamics-v2-gitrepo/scripts/portfolio-monitor.py`).
- **Pending for CEDEXX:**
  1. **Namecheap DNS fix (requires owner login):** Update `_dmarc.cedexx.net` TXT record from `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` → `v=DMARC1; p=none; rua=mailto:support@cedexx.net` (Namecheap redirected the browser subagent to login on Dec 25).
  2. Fix/stop sending internal `alertas@cedexx.net` daily reports to dead `admin@unitecdesign.com`.
