import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seoRoutes from '../data/seo-routes.json';

const SITE_URL = 'https://www.cedexx.net';
const NOINDEX_PATHS = new Set([
  '/admin',
  '/delete-my-data',
  '/payment-success',
  '/payment-cancel',
  '/investor-pitch',
]);

type RouteMeta = {
  title: string;
  description: string;
};

const ROUTE_MAP = seoRoutes as Record<string, RouteMeta>;

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

function setMetaTag(selector: string, attrs: Record<string, string>) {
  let el = document.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

export function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePath(pathname);
    const meta = ROUTE_MAP[path];
    const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    const isNoIndex = NOINDEX_PATHS.has(path) || !meta;

    if (meta) {
      document.title = meta.title;
      setMetaTag('meta[name="description"]', { name: 'description', content: meta.description });
      setMetaTag('meta[property="og:title"]', { property: 'og:title', content: meta.title });
      setMetaTag('meta[property="og:description"]', { property: 'og:description', content: meta.description });
      setMetaTag('meta[property="twitter:title"]', { property: 'twitter:title', content: meta.title });
      setMetaTag('meta[property="twitter:description"]', { property: 'twitter:description', content: meta.description });
    }

    setMetaTag('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
    setMetaTag('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    setMetaTag('meta[name="robots"]', {
      name: 'robots',
      content: isNoIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1',
    });
  }, [pathname]);

  return null;
}
