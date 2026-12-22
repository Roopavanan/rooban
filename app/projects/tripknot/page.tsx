import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import {
  Breadcrumb,
  BrowserFrame,
  Eyebrow as EyebrowBase,
  PhoneFrame,
  StackRow,
  StatTiles,
} from "@/app/components/CaseStudy";

export const metadata: Metadata = {
  title: "Tripknot Case Study | Lead Frontend Developer — Rooban",
  description:
    "How Tripknot was built — a smart travel app with AI-assisted itineraries, curated packages and group trips. Case study covering the mobile app, marketing site and admin panel, led end to end by Rooban.",
  keywords: [
    "Tripknot case study",
    "travel app UI design",
    "React Native travel app",
    "Next.js landing page developer",
    "admin panel development",
    "Lead frontend developer Pondicherry",
  ],
  alternates: {
    canonical: "https://rooban.info/projects/tripknot",
  },
  openGraph: {
    title: "Tripknot — Travel smarter. Experience more.",
    description:
      "A smart travel platform: itinerary generation, curated escapes and stranger trips. Mobile app, landing page and admin panel built as Lead Frontend Developer.",
    url: "https://rooban.info/projects/tripknot",
    siteName: "Rooban Portfolio",
    images: [
      {
        url: "https://rooban.info/projects/tripknot/website.webp",
        width: 1800,
        height: 821,
        alt: "Tripknot landing page",
      },
    ],
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tripknot — Travel smarter. Experience more.",
    description:
      "Case study: smart itineraries, curated escapes and group travel — app, website and admin panel.",
    images: ["https://rooban.info/projects/tripknot/website.webp"],
  },
};

/* Tripknot brand palette, used as accents on the portfolio's dark canvas */
const TEAL = "#2AA79B";
const CREAM = "#F4F2EE";

const highlights = [
  { value: "3", label: "Surfaces shipped", sub: "App · Website · Admin" },
  { value: "Lead", label: "Frontend role", sub: "Architecture to handoff" },
  { value: "2", label: "Themes", sub: "Light & dark, system aware" },
];

const stack = [
  "React Native",
  "Expo",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Reanimated",
  "FastAPI",
  "Python",
  "GCP",
  "REST APIs",
];

const contributions = [
  {
    title: "Mobile app",
    body: "Owned the full app UI — navigation, itinerary builder, discovery feed, maps integration and the light/dark theming system.",
  },
  {
    title: "Marketing website",
    body: "Built the Tripknot landing page in Next.js with server rendering, image optimisation and SEO-ready metadata for organic reach.",
  },
  {
    title: "Admin panel",
    body: "Designed and developed the internal dashboard used to verify businesses, review claims, moderate places and track revenue.",
  },
  {
    title: "Design system",
    body: "Set the type scale, spacing rhythm, colour tokens and reusable components so every surface reads as one product.",
  },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <EyebrowBase accent={TEAL}>{children}</EyebrowBase>
);

export default function TripknotCaseStudy() {
  return (
    <div className="relative z-0 bg-primary font-sans">
      <SiteHeader />

      <main className="paddingX pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb current="Tripknot" />

          {/* ---------- Hero ---------- */}
          <section className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Eyebrow>Smart travel · for the curious</Eyebrow>

              <h1 className="mt-4 text-[40px] font-black leading-[1.05] text-white xs:text-[52px] md:text-[68px]">
                Travel smarter.
                <br />
                <span style={{ color: TEAL }}>Experience more.</span>
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[30px] text-secondary">
                Tripknot helps travelers generate smart itineraries, discover
                hidden gems, explore weekend escapes, and connect with
                like-minded travelers — all in one elegant app.
              </p>

              <p className="mt-6 max-w-xl text-[16px] leading-[28px] text-white/70">
                I worked as the{" "}
                <span className="font-semibold text-white">
                  Lead Frontend Developer
                </span>{" "}
                across the entire product — from the mobile app to the website
                landing page to the internal admin panel.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.tripknot.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-7 py-3 text-[15px] font-semibold text-[#07131a] transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: TEAL }}
                >
                  Visit live site →
                </a>
                <Link
                  href="/#contact"
                  className="rounded-full border border-white/20 px-7 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
                >
                  Work with me
                </Link>
              </div>

              <div className="mt-12 max-w-xl">
                <StatTiles items={highlights} />
              </div>
            </div>

            <div className="mx-auto w-full max-w-[320px]">
              <PhoneFrame
                src="/projects/tripknot/lightmode.webp"
                alt="Tripknot home screen showing trending places and weekend escapes"
                priority
              />
            </div>
          </section>

          {/* ---------- Stack ---------- */}
          <section className="mt-24 border-y border-white/10 py-8">
            <StackRow stack={stack} />
          </section>

          {/* ---------- Website ---------- */}
          <section className="mt-24">
            <Eyebrow>The landing page</Eyebrow>
            <h2 className="sectionHeadText mt-3">The front door.</h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-[30px] text-secondary">
              A fast, server-rendered marketing site that carries the same voice
              as the app — big type, generous whitespace, and a single clear
              action on every screen.
            </p>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/tripknot/website.webp"
                alt="Tripknot marketing website hero section"
                label="tripknot.in"
                width={1800}
                height={821}
              />
            </div>
          </section>

          {/* ---------- Itinerary ---------- */}
          <section className="mt-28 grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>Smart itinerary generation</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Your trip.
                <br />
                Planned intelligently.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Tell us where you&apos;re going, how long, and what you love.
                Tripknot composes a personalized day-by-day itinerary that
                respects your budget, your pace, and the best time to visit each
                spot.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Editable day-by-day plans you can drag, reorder and swap",
                  "Recommendations tuned to your budget and travel pace",
                  "Best-time hints and a live map preview built in",
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-[16px] text-white/80">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: TEAL }}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto w-full max-w-[320px]">
              <PhoneFrame
                src="/projects/tripknot/core-features.webp"
                alt="Plan Your Trip screen with itinerary, explore and group trip entry points"
              />
            </div>
          </section>

          {/* ---------- Explore packages ---------- */}
          <section className="mt-28">
            <div className="max-w-2xl">
              <Eyebrow>Explore packages</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Discover curated escapes.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                From weekend getaways to slow mountain retreats — explore
                handpicked trips designed around mood, pace, and time of year.
              </p>
            </div>

            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-16">
              <figure className="mx-auto w-full max-w-[320px]">
                <PhoneFrame
                  src="/projects/tripknot/explore-packages.webp"
                  alt="Explore trip packages list with Ooty and Puducherry trips"
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Curated packages with duration, group size and dates
                </figcaption>
              </figure>

              <figure className="mx-auto w-full max-w-[320px]">
                <PhoneFrame
                  src="/projects/tripknot/explore.webp"
                  alt="Discover screen with map view and nearby places to eat and visit"
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Map-first discovery for places to visit, eat and stay
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- Strangers trip ---------- */}
          <section className="mt-28 grid items-center gap-14 lg:grid-cols-2">
            <div className="mx-auto w-full max-w-[320px] lg:order-last">
              <PhoneFrame
                src="/projects/tripknot/weekend-escape.webp"
                alt="Weekend escapes carousel and popular places in Puducherry"
              />
            </div>

            <div>
              <Eyebrow>Strangers trip</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Don&apos;t travel alone.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Join trips with travelers heading to the same destination. Share
                journeys, split costs, and create real experiences with
                like-minded people who get it.
              </p>
              <p className="mt-5 text-[16px] leading-[28px] text-white/70">
                Weekend escapes surface short, nearby trips based on distance
                and duration — so an empty Saturday turns into a three-day
                getaway in two taps.
              </p>
            </div>
          </section>

          {/* ---------- Theming ---------- */}
          <section className="mt-28">
            <div className="max-w-2xl">
              <Eyebrow>Theming</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                One product, two moods.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Every screen was built on colour tokens rather than hard-coded
                values, so light and dark modes stay in sync as the product
                grows — contrast checked on both.
              </p>
            </div>

            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-16">
              <figure className="mx-auto w-full max-w-[320px]">
                <PhoneFrame
                  src="/projects/tripknot/lightmode.webp"
                  alt="Tripknot home screen in light mode"
                />
                <figcaption
                  className="mt-4 text-center text-[14px]"
                  style={{ color: CREAM }}
                >
                  Light
                </figcaption>
              </figure>

              <figure className="mx-auto w-full max-w-[320px]">
                <PhoneFrame
                  src="/projects/tripknot/darkmode.webp"
                  alt="Tripknot home screen in dark mode"
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Dark
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- Admin panel ---------- */}
          <section className="mt-28">
            <Eyebrow>Admin panel</Eyebrow>
            <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
              The engine room.
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-[30px] text-secondary">
              Behind the app sits a dashboard the team lives in — business
              claims, photo verifications, place moderation, campaigns, support
              tickets and revenue, all in one dense but calm interface.
            </p>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/tripknot/adminpanel.webp"
                alt="Tripknot admin dashboard with claims, verifications and trending destinations"
                label="admin.tripknot.in"
                width={1800}
                height={1170}
              />
            </div>
          </section>

          {/* ---------- Contributions ---------- */}
          <section className="mt-28">
            <Eyebrow>My role</Eyebrow>
            <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
              What I owned.
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {contributions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#6b728024] p-7"
                >
                  <h3 className="text-[20px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[26px] text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- CTA ---------- */}
          <section className="mt-28 rounded-3xl border border-white/10 bg-[#6b728024] px-8 py-14 text-center">
            <h2 className="text-[30px] font-black text-white sm:text-[38px]">
              Have a product that needs this kind of care?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[28px] text-secondary">
              I build apps, landing pages and internal tools that feel like one
              product — designed, built and shipped end to end.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="rounded-full px-7 py-3 text-[15px] font-semibold text-[#07131a] transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: TEAL }}
              >
                Start a conversation
              </Link>
              <Link
                href="/#project"
                className="rounded-full border border-white/20 px-7 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-white/10"
              >
                See more projects
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
