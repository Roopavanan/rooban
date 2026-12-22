/**
 * RVN Studio: ALL editable content lives in this file.
 * Edit text, prices, links, projects, reels, camera poses and models here.
 * You never need to touch the 3D code for content changes.
 *
 * Anything marked  // TODO(FILL)  still needs your real value.
 */

/* ------------------------------------------------------------------ */
/*  Site + owner                                                       */
/* ------------------------------------------------------------------ */
export const site = {
  name: 'RVN Studio',
  url: 'https://rooban.info', // final domain (used for canonical, OG, schema)
  title: 'RVN Studio | Websites & Reels for Businesses in Pondicherry · Rooban',
  description:
    'Rooban (RVN Studio) builds fast business websites and scroll-stopping reels for shops, clinics, real estate and startups in Pondicherry and across India. Get a free audit on WhatsApp.',
  ogImage: '/og-image.jpg', // 1200×630. Regenerate with `npm run og`
  themeColor: '#0a0e1a',
  locale: 'en_IN',
};

export const owner = {
  name: 'Rooban',
  fullName: 'Roopavanan R',
  role: 'Freelance web developer & digital marketer',
  city: 'Pondicherry',
  region: 'Puducherry',
  country: 'IN',
  monogram: 'RVN',
  tagline: 'Design. Develop. Market. Dominate.',
};

export const contact = {
  whatsapp: '91XXXXXXXXXX', // TODO(FILL): country code + number, digits only, e.g. 919876543210
  whatsappMessage: "Hi Rooban! I found RVN Studio and I'd like a free audit for my business.",
  email: '', // TODO(FILL): e.g. hello@rooban.info (the email link is hidden while empty)
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@madeby_rvn', url: 'https://www.instagram.com/madeby_rvn' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Roopavanan R', url: 'https://www.linkedin.com/in/roopavanan-r-01094121a/' },
    { id: 'github', label: 'GitHub', handle: 'Roopavanan', url: 'https://github.com/Roopavanan' },
  ],
};

/* Analytics: leave empty to disable. Events tracked: whatsapp_click, section_view, project_view */
export const analytics = {
  ga4Id: '', // TODO(FILL): e.g. 'G-XXXXXXXXXX'
  metaPixelId: '', // TODO(FILL): e.g. '123456789012345'
};

/* ------------------------------------------------------------------ */
/*  Intro (hero) card                                                  */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: 'RVN Studio · Pondicherry, India',
  headline: 'Websites and reels that bring customers to your business.',
  sub: "I'm Rooban. I build websites and shoot reels for shops, clinics, real estate and startups. Step inside my studio to see the work.",
  enterLabel: 'Enter the studio',
  whatsappLabel: 'WhatsApp me',
};

/* ------------------------------------------------------------------ */
/*  01 · Websites (shown on the desk monitor)                          */
/*  Screenshots: public/projects/<slug>.webp (1280×800 works best).    */
/*  Until a file exists, the gradient colours are used as placeholder. */
/* ------------------------------------------------------------------ */
export const projects = [
  {
    slug: 'sri-ayurvedic-vaidya-mitra',
    name: 'Sri Ayurvedic Vaidya Mitra',
    category: 'Clinic + online dispensary',
    summary:
      'An Ayurvedic clinic that now books consultations and sells medicines online, run from one custom back office.',
    highlights: ['369-product catalog', 'Consultation booking', 'UPI payments', 'Admin back office'],
    stack: ['Next.js', 'Supabase'],
    url: 'https://www.sriayurvedicvaidyamitra.com/',
    gradient: ['#1f6f4a', '#d9b26a'],
  },
  {
    slug: 'yuvabe-studios',
    name: 'Yuvabe Studios',
    category: 'Company website',
    summary: 'A studio website the team updates themselves: custom admin panel and a built-in blog CMS.',
    highlights: ['Custom admin panel', 'Blog CMS', 'Service pages'],
    stack: ['Next.js'],
    url: 'https://www.yuvabestudios.com/',
    gradient: ['#3b2a8f', '#f0766b'],
  },
  {
    slug: 'aneeras',
    name: 'Aneeras',
    category: 'Startup e-commerce',
    summary: 'An e-commerce platform for a product startup, with transactional emails for orders and enquiries.',
    highlights: ['Online store', 'Order emails', 'Fast product pages'],
    stack: ['Next.js', 'Resend'],
    url: 'https://www.aneeras.com/',
    gradient: ['#7a3e1d', '#f2c48d'],
  },
  {
    slug: 'tripknot',
    name: 'Tripknot',
    category: 'Travel planning & booking',
    summary: 'Travel planning and booking across a mobile app and website, managed from one admin panel.',
    highlights: ['Mobile app + website', 'Package booking', 'Admin panel'],
    stack: ['React Native', 'Next.js'],
    url: 'https://www.tripknot.in/',
    gradient: ['#0f5c7a', '#7fe0d0'],
  },
  {
    slug: 'propcodehub',
    name: 'PropCodeHub',
    category: 'Deals platform',
    summary: 'Prop-firm discount codes and deals, plus trader tools, on a fast Vite front end.',
    highlights: ['Discount code directory', 'Firm comparison', 'Trader calculators'],
    stack: ['React + Vite', 'Supabase'],
    url: 'https://www.propcodehub.com/',
    gradient: ['#121a3a', '#4f8cff'],
  },
  {
    slug: 'yuvanext',
    name: 'YuvaNext',
    category: 'Community web app',
    summary: 'A web app connecting Auroville and Pondicherry units with young learners looking for real-world experience.',
    highlights: ['Unit & learner profiles', 'Opportunity listings', 'REST API'],
    stack: ['Next.js', 'REST API'],
    url: 'https://www.yuvanext.com/',
    gradient: ['#5b1f6b', '#ffb36b'],
  },
];

/* ------------------------------------------------------------------ */
/*  02 · Reels & Video (phone on tripod)                               */
/*  kind: 'mp4' → src '/videos/xyz.mp4' (+ optional poster image)     */
/*        'instagram' → src 'https://www.instagram.com/reel/…'        */
/*        'youtube'   → src = YouTube video id, e.g. 'dQw4w9WgXcQ'    */
/*  Empty src = placeholder card.                                      */
/* ------------------------------------------------------------------ */
export const reels = [
  { id: 'textile-christmas', title: 'Christmas sale reel', client: 'Textile shop', kind: 'mp4', src: '', poster: '', gradient: ['#8a1c2b', '#f5c26b'] },
  { id: 'car-delivery', title: 'Car delivery moment', client: 'Car showroom', kind: 'mp4', src: '', poster: '', gradient: ['#1b2a4a', '#9ad1ff'] },
  { id: 'brand-reel-1', title: 'Brand story reel', client: 'Local brand', kind: 'instagram', src: '', poster: '', gradient: ['#4a1f6b', '#ff7ac8'] },
  { id: 'brand-reel-2', title: 'Product launch reel', client: 'Startup', kind: 'instagram', src: '', poster: '', gradient: ['#0f4f4a', '#6bffd8'] },
  { id: 'youtube-long', title: 'YouTube long-form', client: 'Brand channel', kind: 'youtube', src: '', poster: '', wide: true, gradient: ['#2a0f0f', '#ff5a5a'] },
];

/* ------------------------------------------------------------------ */
/*  03 · Services (whiteboard)                                         */
/*  price: digits as a string, e.g. '14,999'. Empty = "Price on request" */
/* ------------------------------------------------------------------ */
export const services = [
  {
    id: 'website',
    name: 'Business Website',
    price: '', // TODO(FILL)
    unit: '',
    blurb: 'A website that turns Google searches into calls and WhatsApp chats.',
    bullets: [
      'Mobile-first design that loads fast',
      'Google-ready SEO setup with WhatsApp, call & map buttons',
      'Service or product pages with enquiry / booking forms',
    ],
  },
  {
    id: 'reels',
    name: 'Reels & Content',
    price: '', // TODO(FILL)
    unit: '/month',
    blurb: 'Reels that make people stop scrolling and visit your shop.',
    bullets: [
      'Scripted, shot and edited reels for Instagram & YouTube',
      'Content calendar planned around your offers and festivals',
      'Hooks, captions and audio that fit your brand',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Retainer',
    price: '', // TODO(FILL)
    unit: '/month',
    featured: true,
    blurb: 'Reels, Google Business and Meta ads, run for you every month.',
    bullets: [
      'Reels plus Google Business Profile management',
      'Meta ads setup, targeting and weekly optimisation',
      'Monthly report: leads, reach and the next steps',
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  04 · Process (framed boards on the shelf wall)                     */
/* ------------------------------------------------------------------ */
export const process = [
  { num: '01', title: 'Free audit', text: 'I review your website, Google listing and Instagram, then send you a short list of quick wins. Free.' },
  { num: '02', title: 'Plan', text: 'We agree on goals, pages, content and budget. Clear scope, clear price, no surprises.' },
  { num: '03', title: 'Build', text: 'I design, develop and shoot. You see progress every week and approve each step.' },
  { num: '04', title: 'Grow', text: 'Launch, then reels, Google Business and ads bring in steady enquiries, with a report every month.' },
];

/* ------------------------------------------------------------------ */
/*  Sections: order = navigation order.                                */
/*  anchor  = where the numbered hotspot sits (world coords, metres).  */
/*  camera  = pose the camera flies to: position + target (look-at).   */
/*  Tip: press  ?debug  in the URL, then "C" logs the current pose.    */
/* ------------------------------------------------------------------ */
export const sections = [
  {
    id: 'websites',
    num: '01',
    label: 'Websites',
    title: 'Websites that sell',
    intro: 'Real projects for real businesses. Use the arrows to flip through them on the monitor.',
    anchor: [-1.6, 1.9, -4.55],
    camera: {
      desktop: { position: [-1.05, 1.6, -0.95], target: [-1.6, 1.15, -4.55] },
      mobile: { position: [-1.35, 1.6, 0.1], target: [-1.6, 1.2, -4.55] },
    },
  },
  {
    id: 'reels',
    num: '02',
    label: 'Reels & Video',
    title: 'Reels & video',
    intro: 'Short videos made for one job: getting people to stop scrolling and come to you.',
    anchor: [1.9, 2.1, -1.4],
    camera: {
      desktop: { position: [3.3, 1.65, 1.05], target: [1.9, 1.25, -1.4] },
      mobile: { position: [3.4, 1.7, 1.6], target: [1.9, 1.3, -1.4] },
    },
  },
  {
    id: 'services',
    num: '03',
    label: 'Services',
    title: 'Services & pricing',
    intro: 'Three simple packages. Every project starts with a free audit, so you know exactly what you need.',
    anchor: [-4.85, 2.55, -1.6],
    camera: {
      desktop: { position: [-0.65, 1.75, -0.65], target: [-4.95, 1.55, -1.6] },
      mobile: { position: [0.6, 1.8, -1.2], target: [-4.95, 1.6, -1.6] },
    },
  },
  {
    id: 'process',
    num: '04',
    label: 'Process',
    title: 'How we work together',
    intro: 'Four clear steps from first chat to steady enquiries.',
    anchor: [2.75, 2.75, -4.85],
    camera: {
      desktop: { position: [2.75, 1.9, -0.45], target: [2.75, 1.75, -4.95] },
      mobile: { position: [2.75, 1.9, 1.8], target: [2.75, 1.75, -4.95] },
    },
  },
  {
    id: 'contact',
    num: '05',
    label: 'Contact',
    title: 'Get a free audit',
    intro: "Send me your shop, clinic or project name on WhatsApp. I'll reply with honest, practical ideas to get you more customers, free.",
    anchor: [-4.85, 2.75, 1.5],
    camera: {
      desktop: { position: [0.3, 1.8, 3.5], target: [-4.95, 1.55, 2.2] },
      mobile: { position: [0.6, 1.8, 2.9], target: [-4.95, 1.6, 2.1] },
    },
  },
];

/* Overview (isometric-style) camera + orbit limits */
export const overview = {
  camera: {
    desktop: { position: [11.6, 9.8, 11.6], target: [-0.5, 0.25, -0.5] },
    mobile: { position: [22.5, 19.5, 22.5], target: [-0.5, 0.4, -0.5] },
  },
  intro: {
    desktop: { position: [15.5, 11, 17.5], target: [-0.5, 0.6, -0.5] },
    mobile: { position: [25, 19, 27], target: [-0.5, 0.4, -0.5] },
  },
  fov: { desktop: 32, mobile: 38 },
  limits: {
    minAzimuth: 0.1 * Math.PI, // keep the open corner facing the viewer
    maxAzimuth: 0.4 * Math.PI,
    minPolar: 0.62,
    maxPolar: 1.2,
    minDistance: { desktop: 8, mobile: 12 },
    maxDistance: { desktop: 24, mobile: 40 },
  },
  flightSeconds: 1.4,
};

/* ------------------------------------------------------------------ */
/*  Optional GLB models (CC0). Leave file: null to use the built-in    */
/*  procedural version. After downloading + `npm run models`, set e.g. */
/*  file: '/models/chair.glb'. position = floor point, rotationY in    */
/*  degrees, height (or width) = target size in metres (auto-scaled).  */
/*  A missing or broken file silently falls back to procedural.        */
/* ------------------------------------------------------------------ */
export const models = [
  { slot: 'chair', file: null, position: [-1.45, 0, -3.15], rotationY: 200, height: 1.05 },
  { slot: 'plant', file: null, position: [4.3, 0, -4.35], rotationY: 0, height: 1.25 },
  { slot: 'sofa', file: null, position: [3.4, 0, 2.6], rotationY: -90, height: 0.8 },
  { slot: 'floorLamp', file: null, position: [4.45, 0, 1.0], rotationY: 0, height: 1.7 },
  { slot: 'sideTable', file: null, position: [3.35, 0, 0.95], rotationY: 0, height: 0.5 },
  { slot: 'rug', file: null, position: [0.6, 0, 0.2], rotationY: 0, width: 3.6 },
];
