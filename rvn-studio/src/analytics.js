/**
 * GA4 + Meta Pixel placeholders. Fill the IDs in content.js → analytics.
 * Scripts load after the page is idle, so they never slow the first paint.
 * Events: whatsapp_click {source}, section_view {section}, project_view {project}
 */
import { analytics } from './content.js';

const queue = [];

export function track(name, params = {}) {
  if (import.meta.env.DEV) console.debug('[track]', name, params);
  if (window.gtag) window.gtag('event', name, params);
  else queue.push([name, params]);
  if (window.fbq) {
    window.fbq('trackCustom', name, params);
    if (name === 'whatsapp_click') window.fbq('track', 'Contact', params);
  }
}

function loadScript(src) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadVendors() {
  if (analytics.ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', analytics.ga4Id);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${analytics.ga4Id}`);
    queue.splice(0).forEach(([n, p]) => window.gtag('event', n, p));
  }
  if (analytics.metaPixelId) {
    /* Meta Pixel base code (standard snippet) */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', analytics.metaPixelId);
    window.fbq('track', 'PageView');
  }
}

export function initAnalytics() {
  document.addEventListener('click', (e) => {
    const wa = e.target.closest('[data-wa]');
    if (wa) track('whatsapp_click', { source: wa.dataset.wa });
  });
  if (!analytics.ga4Id && !analytics.metaPixelId) return;
  const go = () => ('requestIdleCallback' in window ? requestIdleCallback(loadVendors, { timeout: 4000 }) : setTimeout(loadVendors, 2500));
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}
