/**
 * Pure string renderers: content.js → HTML.
 * Runs in Node (Vite plugin, at dev + build time) so every word is real,
 * crawlable HTML, and the same markup is the no-WebGL fallback page.
 */
import { site, owner, contact, hero, projects, reels, services, process, sections, doors } from './content.js';

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const waLink = (message = contact.whatsappMessage) =>
  `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

/* ---------- icons (inline SVG, currentColor) ---------- */
const svg = (d, vb = '0 0 24 24') =>
  `<svg viewBox="${vb}" width="20" height="20" aria-hidden="true" focusable="false">${d}</svg>`;
export const icons = {
  whatsapp: svg('<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/>'),
  instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/>'),
  linkedin: svg('<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z"/>'),
  github: svg('<path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8"/>'),
  prev: svg('<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  next: svg('<path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  overview: svg('<path d="M12 3 3 8l9 5 9-5-9-5Z M3 13l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'),
  reset: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
  fullscreen: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
  play: svg('<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>'),
  external: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>'),
};

const waBtn = (label, message, cls = 'btn btn--wa', source = 'cta') =>
  `<a class="${cls}" href="${esc(waLink(message))}" target="_blank" rel="noopener" data-wa="${esc(source)}">${icons.whatsapp}<span>${esc(label)}</span></a>`;

/* ---------- section bodies ---------- */
function websitesBody() {
  const items = projects
    .map(
      (p, i) => `
      <article class="project${i === 0 ? ' is-active' : ''}" data-project="${i}" aria-label="${esc(p.name)}">
        <figure class="project__shot" style="--g1:${p.gradient[0]};--g2:${p.gradient[1]}">
          <span class="project__ph" aria-hidden="true">${esc(p.name)}</span>
          <img src="/work/${esc(p.slug)}.webp" alt="${esc(p.name)} website screenshot" width="1280" height="800" loading="lazy" decoding="async" onerror="this.remove()">
        </figure>
        <p class="project__cat">${esc(p.category)}</p>
        <h3 class="project__name">${esc(p.name)}</h3>
        <p>${esc(p.summary)}</p>
        <ul class="chips" aria-label="Highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        <p class="project__stack"><span class="sr-only">Built with: </span>${p.stack.map(esc).join(' · ')}</p>
        ${p.url ? `<a class="link" href="${esc(p.url)}" target="_blank" rel="noopener">Visit live site ${icons.external}</a>` : ''}
      </article>`,
    )
    .join('');
  return `
    <div class="pager" data-3d-only>
      <button class="icon-btn" type="button" data-project-prev aria-label="Previous project">${icons.prev}</button>
      <p class="pager__count" aria-live="polite"><span data-project-index>1</span> / ${projects.length}</p>
      <button class="icon-btn" type="button" data-project-next aria-label="Next project">${icons.next}</button>
    </div>
    <div class="projects">${items}</div>
    ${waBtn('I want a website like this', 'Hi Rooban! I saw your website projects on RVN Studio. Can we talk about a website for my business?', 'btn btn--wa', 'websites')}`;
}

function reelsBody() {
  const cards = reels
    .map((r) => {
      const ph = `<span class="reel__ph" aria-hidden="true">${icons.play}<em>Coming soon</em></span>`;
      let media = ph;
      if (r.src && r.kind === 'mp4') {
        media = `<video class="reel__video" src="${esc(r.src)}${r.poster ? '' : '#t=0.1'}" ${r.poster ? `poster="${esc(r.poster)}"` : ''} muted loop playsinline preload="${r.poster ? 'none' : 'metadata'}" aria-label="${esc(r.title)}"></video>
          <button class="reel__play" type="button" aria-label="Play ${esc(r.title)}">${icons.play}</button>`;
      } else if (r.src && r.kind === 'instagram') {
        const ig = r.src.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/)?.[1] || '';
        media = `<a class="reel__link" href="${esc(r.src)}" target="_blank" rel="noopener" data-ig="${esc(ig)}" aria-label="Watch ${esc(r.title)}">${r.poster ? `<img src="${esc(r.poster)}" alt="" width="480" height="854" loading="lazy" decoding="async">` : ''}${icons.play}<em>Watch reel</em></a>`;
      } else if (r.src && r.kind === 'youtube') {
        media = `<button class="reel__yt" type="button" data-yt="${esc(r.src)}" aria-label="Play ${esc(r.title)} on YouTube">
          <img src="https://i.ytimg.com/vi/${esc(r.src)}/hqdefault.jpg" alt="" loading="lazy">${icons.play}</button>`;
      }
      return `
      <li class="reel${r.wide ? ' reel--wide' : ''}" style="--g1:${r.gradient[0]};--g2:${r.gradient[1]}">
        <div class="reel__frame">${media}</div>
        <p class="reel__title">${esc(r.title)}</p>
        <p class="reel__client">${esc(r.client)}</p>
      </li>`;
    })
    .join('');
  return `<ul class="reels">${cards}</ul>
    ${waBtn('Get reels for my business', 'Hi Rooban! I saw your reels on RVN Studio. Can you make reels for my business?', 'btn btn--wa', 'reels')}`;
}

export const priceText = (s) => (s.price ? `from ₹${s.price}${s.unit || ''}` : 'Price on request');

function servicesBody() {
  return `<div class="services">${services
    .map(
      (s) => `
      <article class="service${s.featured ? ' service--featured' : ''}">
        ${s.featured ? '<p class="service__badge">Most results</p>' : ''}
        <h3>${esc(s.name)}</h3>
        <p class="service__price">${esc(priceText(s))}</p>
        <p class="service__blurb">${esc(s.blurb)}</p>
        <ul class="ticks">${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        ${waBtn('Ask about this', `Hi Rooban! I'm interested in the ${s.name} package. Can you share details?`, 'btn btn--ghost btn--sm', `service_${s.id}`)}
      </article>`,
    )
    .join('')}</div>`;
}

function processBody() {
  return `<ol class="steps">${process
    .map(
      (p) => `
      <li class="step"><span class="step__num" aria-hidden="true">${esc(p.num)}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></li>`,
    )
    .join('')}</ol>
    ${waBtn('Start with a free audit', contact.whatsappMessage, 'btn btn--wa', 'process')}`;
}

function contactBody() {
  return `
    <div class="contact">
      ${waBtn('Get my free audit on WhatsApp', contact.whatsappMessage, 'btn btn--wa btn--lg', 'contact')}
      ${contact.email ? `<a class="btn btn--ghost" href="mailto:${esc(contact.email)}">${icons.mail}<span>${esc(contact.email)}</span></a>` : ''}
      <ul class="socials">${contact.socials
        .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener me" aria-label="${esc(s.label)}: ${esc(s.handle)}">${icons[s.id] || ''}<span>${esc(s.label)}</span></a></li>`)
        .join('')}</ul>
      <p class="contact__loc">${icons.pin}<span>Based in ${esc(owner.city)}, India · working with clients across India</span></p>
    </div>`;
}

const bodies = { websites: websitesBody, reels: reelsBody, services: servicesBody, process: processBody, contact: contactBody };

export function renderSections() {
  return sections
    .map(
      (s) => `
  <section class="section" id="${s.id}" data-section="${s.id}" aria-labelledby="${s.id}-title">
    <header class="section__head">
      <p class="section__num" aria-hidden="true">${s.num} · ${esc(s.label)}</p>
      <h2 id="${s.id}-title" tabindex="-1">${esc(s.title)}</h2>
      <p class="section__intro">${esc(s.intro)}</p>
    </header>
    ${bodies[s.id]()}
  </section>`,
    )
    .join('\n');
}

export function renderHero() {
  return `
  <div class="hero__card glass">
    <p class="eyebrow">${esc(hero.eyebrow)}</p>
    <h1>${esc(hero.headline)}</h1>
    <p class="hero__sub">${esc(hero.sub)}</p>
    <div class="hero__actions">
      <button class="btn btn--primary" type="button" id="enter" data-3d-only disabled>
        <span class="enter__label">Loading studio…</span>
        <span class="enter__bar" aria-hidden="true"><i></i></span>
      </button>
      <a class="btn btn--primary" href="#websites" data-fallback-only>See my work</a>
      ${waBtn(hero.whatsappLabel, contact.whatsappMessage, 'btn btn--wa', 'hero')}
    </div>
    <p class="hero__progress" id="load-status" role="status" aria-live="polite" data-3d-only>Loading studio: 0%</p>
  </div>`;
}

export function renderNav() {
  return sections
    .map(
      (s, i) =>
        `<li><button type="button" class="nav__item" data-goto="${s.id}" aria-label="Go to ${s.num} ${esc(s.label)}"><span class="nav__num">${s.num}</span><span class="nav__label">${esc(s.label)}</span></button></li>`,
    )
    .join('');
}

export function renderHotspots() {
  const nums = sections
    .map(
      (s) =>
        `<button type="button" class="hotspot" data-hotspot="${s.id}" data-group="room" aria-label="Open ${s.num} ${esc(s.label)}" tabindex="-1"><span class="hotspot__num">${s.num}</span><span class="hotspot__label">${esc(s.label)}</span></button>`,
    )
    .join('');
  const door = (id, group, label, glyph) =>
    `<button type="button" class="hotspot hotspot--door" data-hotspot="${id}" data-group="${group}" aria-label="${esc(label)}" tabindex="-1"><span class="hotspot__num">${glyph}</span><span class="hotspot__label">${esc(label)}</span></button>`;
  return (
    nums +
    door('exit', 'room', doors.exit.label, '&#8592;')
  );
}

export function renderJsonLd() {
  const sameAs = contact.socials.map((s) => s.url);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: owner.fullName,
        alternateName: owner.name,
        jobTitle: owner.role,
        url: site.url,
        sameAs,
        address: { '@type': 'PostalAddress', addressLocality: owner.city, addressRegion: owner.region, addressCountry: owner.country },
        knowsAbout: ['Web development', 'Next.js', 'Digital marketing', 'Instagram reels', 'Meta ads', 'Google Business Profile', 'SEO'],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#business`,
        name: site.name,
        description: site.description,
        url: site.url,
        image: site.url + site.ogImage,
        founder: { '@id': `${site.url}/#person` },
        address: { '@type': 'PostalAddress', addressLocality: owner.city, addressRegion: owner.region, addressCountry: owner.country },
        areaServed: [{ '@type': 'City', name: 'Pondicherry' }, { '@type': 'Country', name: 'India' }],
        ...(contact.whatsapp && !/X/.test(contact.whatsapp) ? { telephone: '+' + contact.whatsapp.replace(/\D/g, '') } : {}),
        ...(contact.email ? { email: contact.email } : {}),
        sameAs,
        makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.blurb } })),
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

export function renderHead() {
  const og = site.url + site.ogImage;
  return `
    <title>${esc(site.title)}</title>
    <meta name="description" content="${esc(site.description)}">
    <link rel="canonical" href="${esc(site.url)}/">
    <meta name="theme-color" content="${site.themeColor}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${esc(site.name)}">
    <meta property="og:title" content="${esc(site.title)}">
    <meta property="og:description" content="${esc(site.description)}">
    <meta property="og:url" content="${esc(site.url)}/">
    <meta property="og:image" content="${esc(og)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="${site.locale}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(site.title)}">
    <meta name="twitter:description" content="${esc(site.description)}">
    <meta name="twitter:image" content="${esc(og)}">
    ${renderJsonLd()}`;
}

export const renderTokens = {
  '<!--HEAD-->': renderHead,
  '<!--HERO-->': renderHero,
  '<!--SECTIONS-->': renderSections,
  '<!--NAV-->': renderNav,
  '<!--HOTSPOTS-->': renderHotspots,
  '<!--WA_FAB-->': () =>
    `<a class="fab-wa" href="${esc(waLink())}" target="_blank" rel="noopener" data-wa="floating" aria-label="Chat with Rooban on WhatsApp">${icons.whatsapp}<span class="fab-wa__label">Free audit</span></a>`,
  '<!--LOGO-->': () =>
    `<a class="logo" href="/"><img class="logo__mark" src="/logo.svg" alt="${esc(site.name)}" width="668" height="455" decoding="async"><span class="logo__tag">${esc(owner.tagline)}</span></a>`,
  '<!--ICON_PREV-->': () => icons.prev,
  '<!--ICON_NEXT-->': () => icons.next,
  '<!--ICON_CLOSE-->': () => icons.close,
  '<!--ICON_OVERVIEW-->': () => icons.overview,
  '<!--ICON_RESET-->': () => icons.reset,
  '<!--ICON_FULLSCREEN-->': () => icons.fullscreen,
};
