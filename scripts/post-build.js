#!/usr/bin/env node
/**
 * ═══════════════════════════════════════════════════════════
 * CEDEXX Build Integration Script
 * ═══════════════════════════════════════════════════════════
 * 
 * Run this after `npm run build` (Vite) to inject SEO schema markup
 * into all built HTML files. Also copies the agentic engine into dist.
 * 
 * Usage:
 *   node scripts/post-build.js
 *   
 * Or add to package.json:
 *   "build": "tsc && vite build && node scripts/post-build.js"
 * ═══════════════════════════════════════════════════════════
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SEO_SCRIPT = path.join(ROOT, 'seo', 'inject-schema.js');

console.log('\n╔═══════════════════════════════════════════════════════════╗');
console.log('║  CEDEXX Post-Build Integration                            ║');
console.log('╚═══════════════════════════════════════════════════════════╝\n');

// 1. Verify dist exists
if (!fs.existsSync(DIST)) {
  console.error('❌ dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

// 2. Run SEO injection
console.log('🔍 Injecting Schema.org structured data...');
try {
  execSync(`node "${SEO_SCRIPT}" --dist "${DIST}"`, { stdio: 'inherit' });
} catch (err) {
  console.error('⚠️  SEO injection failed, but build continues');
}

// 3. Copy agentic engine to dist (if using static hosting)
const AGENTIC_V2 = path.join(ROOT, 'seo', 'agentic-engine-v2.js');
const AGENTIC_LEGACY = path.join(ROOT, 'public', 'agentic-engine.js');
const AGENTIC_DEST = path.join(DIST, 'agentic-engine.js');

if (fs.existsSync(AGENTIC_V2)) {
  fs.copyFileSync(AGENTIC_V2, AGENTIC_DEST);
  console.log('✅ Copied agentic-engine-v2.js → dist/agentic-engine.js');
} else if (fs.existsSync(AGENTIC_LEGACY)) {
  fs.copyFileSync(AGENTIC_LEGACY, AGENTIC_DEST);
  console.log('✅ Copied legacy agentic-engine.js → dist/agentic-engine.js');
}

// 4. Copy agentic-config.js if it exists
const CONFIG_SRC = path.join(ROOT, 'public', 'agentic-config.js');
const CONFIG_DEST = path.join(DIST, 'agentic-config.js');
if (fs.existsSync(CONFIG_SRC)) {
  fs.copyFileSync(CONFIG_SRC, CONFIG_DEST);
  console.log('✅ Copied agentic-config.js → dist/agentic-config.js');
}

// 4b. Generate per-route static HTML shells with self-referencing canonicals for non-JS crawlers
const ROUTES_PATH = path.join(ROOT, 'src', 'data', 'seo-routes.json');
const indexHtml = path.join(DIST, 'index.html');
const escapeAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

if (fs.existsSync(ROUTES_PATH) && fs.existsSync(indexHtml)) {
  const routes = JSON.parse(fs.readFileSync(ROUTES_PATH, 'utf8'));
  const baseHtml = fs.readFileSync(indexHtml, 'utf8');
  const SITE_URL = 'https://www.cedexx.net';
  let generatedCount = 0;

  for (const [routePath, meta] of Object.entries(routes)) {
    if (routePath === '/') continue;
    const slug = routePath.replace(/^\/+|\/+$/g, '');
    if (!slug) continue;

    const canonicalUrl = `${SITE_URL}/${slug}`;
    const safeTitle = escapeAttr(meta.title);
    const safeDesc = escapeAttr(meta.description);
    const safeH1 = escapeAttr(meta.h1 || meta.title);
    const safeSummary = escapeAttr(meta.summary || meta.description);

    let html = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDesc}" />`)
      .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`)
      .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`)
      .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`)
      .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`)
      .replace(/<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="twitter:title" content="${safeTitle}" />`)
      .replace(/<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="twitter:description" content="${safeDesc}" />`)
      .replace(/<h1>[\s\S]*?<\/h1>/i, `<h1>${safeH1}</h1>`)
      .replace(/(<h1>[\s\S]*?<\/h1>\s*<p>)[\s\S]*?(<\/p>)/i, `$1${safeSummary}$2`);

    const outFile = path.join(DIST, `${slug}.html`);
    fs.writeFileSync(outFile, html, 'utf8');
    generatedCount++;
  }
  console.log(`✅ Generated ${generatedCount} static route HTML shells with self-referencing canonicals`);
}

// 5. Verify key pages have schema
if (fs.existsSync(indexHtml)) {
  const content = fs.readFileSync(indexHtml, 'utf8');
  const hasSchema = content.includes('"@context":"https://schema.org"') || 
                    content.includes('"@context": "https://schema.org"');
  const hasMedical = content.includes('MedicalBusiness') || content.includes('MedicalWebPage');
  
  console.log('\n📊 SEO Verification:');
  console.log(`   Schema.org present: ${hasSchema ? '✅' : '❌'}`);
  console.log(`   MedicalBusiness:    ${hasMedical ? '✅' : '❌'}`);
  
  if (!hasSchema) {
    console.warn('\n⚠️  WARNING: index.html missing Schema.org markup. Check SEO injection.');
  }
}

console.log('\n✨ Post-build complete!\n');
