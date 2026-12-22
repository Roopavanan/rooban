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
/*  Screenshots: public/work/<slug>.webp (1280×800 works best).    */
/*  Until a file exists, the gradient colours are used as placeholder. */
/* ------------------------------------------------------------------ */
export const projects = [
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
/*  02 · Reels & Video (phone on tripod): 3 cards                     */
/*  kind: 'mp4'       → your own file: put it in public/videos/ and set   */
/*                      src '/videos/xyz.mp4'. Plays inside the site.     */
/*                      Optional poster '/videos/xyz.webp' (cover image), */
/*                      otherwise the first frame is shown.               */
/*        'instagram' → src 'https://www.instagram.com/reel/…'           */
/*                      (plays in a pop-up player on the site; optional  */
/*                      poster = cover image for the card, made with     */
/*                      scripts/prepare-reel-covers.mjs → /reels/*.webp)  */
/*        'youtube'   → src = YouTube video id, e.g. 'dQw4w9WgXcQ'       */
/*  Empty src = "Coming soon" card.                                       */
/* ------------------------------------------------------------------ */
export const reels = [
  { id: 'everest-christmas', title: 'Christmas sale reel', client: 'Everest Garments · Textile shop', kind: 'instagram', src: 'https://www.instagram.com/reel/DhDPHx2BqWu/', poster: '/reels/everest-christmas.webp', gradient: ['#8a1c2b', '#f5c26b'] },
  { id: 'thoondil-new-year', title: 'New Year party promo', client: 'Thoondil Kitchen · Restaurant', kind: 'instagram', src: 'https://www.instagram.com/reel/DS5SdNrE0pl/', poster: '/reels/thoondil-new-year.webp', gradient: ['#1b2a4a', '#9ad1ff'] },
  { id: 'wellthyfy-wellness', title: 'Wellness reel (Tamil)', client: 'Wellthyfy · Wellness', kind: 'instagram', src: 'https://www.instagram.com/reel/Dg9OSS_hdyh/', poster: '/reels/wellthyfy-wellness.webp', gradient: ['#4a1f6b', '#ff7ac8'] },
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
/*  The studio is a closed room: x −5…5, z −5…5, ceiling 3.2 m.        */
/*  Back wall z=−5: window, desk (01), shelf + frames (04)             */
/*  Left wall x=−5: whiteboard (03), exit door                         */
/*  Right wall x=+5: filming set (02) · Front wall z=+5: sofa (05)     */
/*  anchor  = where the numbered hotspot sits (world coords, metres).  */
/*  camera  = pose the camera flies to: position, target (look-at),    */
/*            fov (degrees, optional).                                 */
/*  Tip: open ?debug, press C to log the current pose.                 */
/* ------------------------------------------------------------------ */
export const sections = [
  {
    id: 'websites',
    num: '01',
    label: 'Websites',
    title: 'Websites that sell',
    intro: 'Real projects for real businesses. Use the arrows to flip through them on the monitor.',
    anchor: [-1.6, 1.8, -4.55],
    camera: {
      desktop: { position: [-1.05, 1.6, -0.95], target: [-1.6, 1.15, -4.55], fov: 34 },
      mobile: { position: [-1.3, 1.6, -1.6], target: [-1.6, 1.2, -4.55], fov: 50 },
    },
  },
  {
    id: 'reels',
    num: '02',
    label: 'Reels & Video',
    title: 'Reels & video',
    intro: 'Short videos made for one job: getting people to stop scrolling and come to you.',
    anchor: [4.3, 2.2, 1.6],
    camera: {
      desktop: { position: [1.0, 1.75, -0.3], target: [3.8, 1.2, 1.65], fov: 42 },
      mobile: { position: [0.3, 1.6, -1.0], target: [3.0, 1.0, 1.6], fov: 64 },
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
      desktop: { position: [-0.65, 1.75, -0.65], target: [-4.95, 1.55, -1.6], fov: 34 },
      mobile: { position: [-1.4, 1.7, -1.45], target: [-4.95, 1.55, -1.6], fov: 54 },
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
      desktop: { position: [2.75, 1.9, -0.45], target: [2.75, 1.75, -4.95], fov: 34 },
      mobile: { position: [2.75, 1.85, -1.2], target: [2.75, 1.75, -4.95], fov: 54 },
    },
  },
  {
    id: 'contact',
    num: '05',
    label: 'Contact',
    title: 'Get a free audit',
    intro: "Send me your shop, clinic or project name on WhatsApp. I'll reply with honest, practical ideas to get you more customers, free.",
    anchor: [-0.6, 2.85, 4.6],
    camera: {
      desktop: { position: [-0.5, 1.65, 0.1], target: [-0.6, 1.45, 4.6], fov: 46 },
      mobile: { position: [-0.55, 1.6, -0.6], target: [-0.6, 1.3, 4.6], fov: 66 },
    },
  },
];

/* Door markers: "Enter studio" on the street, "Exit" inside (world coords of each scene) */
/* Wall posters. Images live in public/posters/ (made from public/wallposter/ by
   `node scripts/prepare-posters.mjs`). at = centre [x, y, z] in metres,
   wall = which wall it hangs on, size = [width, height] in metres (keep the
   image's aspect ratio). Room walls: back z = -5, front z = +5, left x = -5, right x = +5. */
export const decor = {
  posters: [
    // above the desk (back wall): Iron Man in the centre
    { src: '/posters/cap.webp', wall: 'back', at: [-2.75, 2.3], size: [0.48, 0.74] },
    { src: '/posters/ironman.webp', wall: 'back', at: [-1.6, 2.36], size: [1.3, 0.73] },
    { src: '/posters/thor.webp', wall: 'back', at: [-0.45, 2.3], size: [0.42, 0.75] },
    // right wall, between the back corner and the filming set
    { src: '/posters/leo.webp', wall: 'right', at: [-2.4, 1.75], size: [0.85, 1.2] },
    // left wall, back corner
    { src: '/posters/doom.webp', wall: 'left', at: [-3.95, 1.8], size: [0.6, 0.9] },
    // front wall, either side of the sofa
    { src: '/posters/shangchi.webp', wall: 'front', at: [-3.6, 1.85], size: [1.1, 0.62] },
    { src: '/posters/spidy.webp', wall: 'front', at: [2.6, 1.85], size: [1.3, 0.73] },
  ],
};

export const doors = {
  exit: { anchor: [-4.8, 2.5, 3.0], label: 'Exit to street' },
};

/* Overview = standing in the middle of the studio, free 360° look-around */
export const overview = {
  camera: {
    desktop: { position: [0.2, 1.65, 0.8], target: [-0.4, 1.45, -4], fov: 62 },
    mobile: { position: [0.2, 1.65, 0.8], target: [-0.4, 1.15, -4], fov: 74 },
  },
  /* Street intro (separate scene). Studio front is z = 0; the door is at x ≈ 1.1. */
  street: {
    intro: {
      desktop: { position: [5.5, 3.0, 29], target: [1.6, 4.3, 0], fov: 32 },
      mobile: { position: [1.2, 3.4, 38], target: [0.3, -1.6, 0], fov: 38 },
    },
    door: {
      desktop: { position: [1.1, 1.55, 1.6], target: [1.1, 1.45, -3], fov: 50 },
      mobile: { position: [1.1, 1.55, 1.6], target: [1.1, 1.45, -3], fov: 60 },
    },
  },
  /* Just through the door (left wall), before walking to the middle */
  entry: {
    desktop: { position: [-4.3, 1.65, 3.0], target: [0.5, 1.5, 1.4], fov: 62 },
    mobile: { position: [-4.3, 1.65, 3.0], target: [0.5, 1.5, 1.4], fov: 74 },
  },
  /* Walking out: facing the door from inside */
  exit: {
    desktop: { position: [-3.9, 1.6, 3.0], target: [-6, 1.45, 3.0], fov: 55 },
    mobile: { position: [-3.9, 1.6, 3.0], target: [-6, 1.45, 3.0], fov: 65 },
  },
  /* Look-around limits in the overview: how far up/down you can tilt (radians from level) */
  look: { up: 0.75, down: 0.85, minFov: 35, maxFov: 80 },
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
  { slot: 'plant', file: null, position: [4.35, 0, -4.35], rotationY: 0, height: 1.25 },
  { slot: 'sofa', file: null, position: [-0.6, 0, 4.4], rotationY: 180, height: 0.8 },
  { slot: 'floorLamp', file: null, position: [-2.35, 0, 4.5], rotationY: 0, height: 1.7 },
  { slot: 'sideTable', file: null, position: [1.05, 0, 4.45], rotationY: 0, height: 0.5 },
  { slot: 'rug', file: null, position: [-0.3, 0, 1.9], rotationY: 0, width: 3.6 },
  { slot: 'plant', file: null, position: [-4.4, 0, 4.4], rotationY: 40, height: 1.1 },
];
