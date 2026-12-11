/**
 * Edge entry for archray.dev.
 *
 * Workers static assets answer on both schemes and both hostnames of a custom domain,
 * and emit 307 Temporary Redirects for directory trailing slashes and `.html` stripping.
 * This Worker consolidates host, scheme, and known alias paths into a single 301
 * Permanent Redirect before asset lookup, upgrades any remaining asset 307/308
 * trailing-slash redirects to 301, and marks `*.workers.dev` preview responses as
 * `X-Robots-Tag: noindex, nofollow` so preview hosts never leak into search indices.
 *
 * Canonical form: https://archray.dev/<path>?<query>
 */

const APEX = 'archray.dev';
const WWW = `www.${APEX}`;
const ORIGIN = `https://${APEX}`;
// Worker-generated responses bypass site/_headers, so the HSTS signal is set here too.
const HSTS = 'max-age=31536000';

/**
 * @param {string} hostname
 * @returns {boolean}
 */
export function isPreviewHost(hostname) {
  return hostname.endsWith('.workers.dev');
}

/**
 * Normalize known non-canonical path aliases in a single hop.
 * @param {string} pathname
 * @param {string} search
 * @returns {{ pathname: string, search: string }}
 */
function normalizePath(pathname, search) {
  let nextPath = pathname;
  let nextSearch = search;

  if (nextPath === '/index.html' || nextPath === '/en' || nextPath === '/en/') {
    nextPath = '/';
  } else if (nextPath.endsWith('/index.html')) {
    nextPath = nextPath.slice(0, -'index.html'.length);
  } else if (nextPath === '/demo.html' || nextPath === '/demo/') {
    nextPath = '/demo';
  } else if (nextPath === '/compare' || nextPath === '/compare/') {
    nextPath = '/compare/mermaid-structurizr-eraser/';
  } else if (nextPath === '/zh/compare' || nextPath === '/zh/compare/') {
    nextPath = '/zh/compare/mermaid-structurizr-eraser/';
  } else if (nextPath === '/zh/demo' || nextPath === '/zh/demo/') {
    nextPath = '/demo';
    const params = new URLSearchParams(search);
    if (!params.has('locale')) params.set('locale', 'zh-CN');
    const qs = params.toString();
    nextSearch = qs ? `?${qs}` : '';
  }

  // Localized sections are directories: /ja, /ko, /de, /es (and /zh) and
  // their clean sub-paths must carry a trailing slash before asset lookup.
  const languageRoots = ['/zh', '/ja', '/ko', '/de', '/es'];
  if (languageRoots.includes(nextPath)) {
    nextPath += '/';
  } else if (
    languageRoots.some((root) => nextPath.startsWith(`${root}/`))
    && !nextPath.endsWith('/')
    && !/\.[a-z0-9]+$/i.test(nextPath)
  ) {
    nextPath += '/';
  }

  return { pathname: nextPath, search: nextSearch };
}

/**
 * @param {URL} url
 * @returns {string | null} absolute canonical URL, or null when already canonical
 */
export function canonicalLocation(url) {
  const onApex = url.hostname === APEX;
  const onWww = url.hostname === WWW;
  // Local dev and *.workers.dev previews must keep working.
  if (!onApex && !onWww) return null;

  const normalized = normalizePath(url.pathname, url.search);
  const pathChanged = normalized.pathname !== url.pathname || normalized.search !== url.search;

  // Built by hand rather than mutating a URL: the redirect must never inherit the
  // request's scheme, even if a dev proxy normalises it.
  if (onApex && url.protocol === 'https:' && !pathChanged) return null;
  return `${ORIGIN}${normalized.pathname}${normalized.search}`;
}

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: (request: Request) => Promise<Response> } }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);
    const location = canonicalLocation(url);
    if (location) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: location,
          'Cache-Control': 'public, max-age=3600',
          'Strict-Transport-Security': HSTS
        }
      });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD', 'Strict-Transport-Security': HSTS }
      });
    }

    const response = await env.ASSETS.fetch(request);
    const preview = isPreviewHost(url.hostname);

    if (response.status === 307 || response.status === 308) {
      const loc = response.headers.get('location');
      if (loc) {
        const headers = new Headers(response.headers);
        headers.set('Location', new URL(loc, url.origin).toString());
        headers.set('Cache-Control', 'public, max-age=3600');
        headers.set('Strict-Transport-Security', HSTS);
        if (preview) headers.set('X-Robots-Tag', 'noindex, nofollow');
        return new Response(null, { status: 301, headers });
      }
    }

    if (preview) {
      const headers = new Headers(response.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }

    return response;
  }
};
