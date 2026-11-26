/**
 * Edge entry for archray.dev.
 *
 * Workers static assets answer on both schemes and both hostnames of a custom domain,
 * so `http://archray.dev/…` and `http://www.archray.dev/…` were served as 200 with full
 * HTML — duplicate content for crawlers, and no signal that HTTPS is the only origin.
 * `_redirects` cannot match on scheme or host, so those canonicalisations happen here,
 * before the asset lookup. Everything else is delegated to the asset binding.
 *
 * Canonical form: https://archray.dev/<path>?<query>
 */

const APEX = 'archray.dev';
const WWW = `www.${APEX}`;
const ORIGIN = `https://${APEX}`;
// Worker-generated responses bypass site/_headers, so the HSTS signal is set here too.
const HSTS = 'max-age=31536000';

/**
 * @param {URL} url
 * @returns {string | null} absolute canonical URL, or null when already canonical
 */
export function canonicalLocation(url) {
  const onApex = url.hostname === APEX;
  const onWww = url.hostname === WWW;
  // Local dev and *.workers.dev previews must keep working.
  if (!onApex && !onWww) return null;
  // Built by hand rather than mutating a URL: the redirect must never inherit the
  // request's scheme, even if a dev proxy normalises it.
  if (onApex && url.protocol === 'https:') return null;
  return `${ORIGIN}${url.pathname}${url.search}`;
}

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: (request: Request) => Promise<Response> } }} env
   */
  async fetch(request, env) {
    const location = canonicalLocation(new URL(request.url));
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
    return env.ASSETS.fetch(request);
  }
};
