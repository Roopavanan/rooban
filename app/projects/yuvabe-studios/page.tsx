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
  title: "Yuvabe Studios Case Study | Next.js Site, Admin Panel & Blog CMS — Rooban",
  description:
    "How the Yuvabe Studios website was built — a fully responsive Next.js marketing site with a custom admin panel and blog management system, developed end to end by Rooban.",
  keywords: [
    "Yuvabe Studios website",
    "Next.js website with admin panel",
    "custom blog CMS development",
    "responsive website developer",
    "agency website case study",
    "Frontend developer Auroville Pondicherry",
  ],
  alternates: {
    canonical: "https://rooban.info/projects/yuvabe-studios",
  },
  openGraph: {
    title: "Yuvabe Studios — Build the right product faster.",
    description:
      "A fully responsive Next.js site with a custom admin panel and blog management system, built end to end.",
    url: "https://rooban.info/projects/yuvabe-studios",
    siteName: "Rooban Portfolio",
    images: [
      {
        url: "https://rooban.info/projects/yuvabe-studios/home.webp",
        width: 1800,
        height: 892,
        alt: "Yuvabe Studios homepage",
      },
    ],
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuvabe Studios — Build the right product faster.",
    description:
      "Case study: responsive Next.js site, custom admin panel and blog CMS, built end to end.",
    images: ["https://rooban.info/projects/yuvabe-studios/home.webp"],
  },
};

/* Yuvabe Studios brand palette — violet on white, brightened for the dark canvas */
const VIOLET = "#7C3AED";
const VIOLET_LIGHT = "#A78BFA";

const highlights = [
  { value: "3", label: "Breakpoint tiers", sub: "Desktop · Tablet · Mobile" },
  { value: "100%", label: "Editable content", sub: "No code changes" },
  { value: "5", label: "Core sections", sub: "About · Services · Work · Blog · Careers" },
  { value: "1", label: "Developer", sub: "Built end to end" },
];

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Admin Panel",
  "Blog CMS",
  "REST APIs",
];

const adminFeatures = [
  {
    title: "Section-level editing",
    body: "Headlines, body copy, CTAs and imagery on every page are fields in the admin panel — the team ships a copy change in a minute, not a deploy cycle.",
  },
  {
    title: "Work & services entries",
    body: "Case studies and service offerings are managed as records, so a new client project appears on the Work page with its own filter category automatically.",
  },
  {
    title: "Media handling",
    body: "Uploads are optimised and served in modern formats, keeping page weight down no matter what the team drops in.",
  },
  {
    title: "Gated access",
    body: "Sign-in is limited to Yuvabe Studios work emails, so only the team can reach the studio and publish — content goes live without touching the codebase.",
  },
];

const contributions = [
  {
    title: "Full site build",
    body: "Every page — Home, About, Services, Work, Blog and Careers — designed in code and built from scratch in Next.js.",
  },
  {
    title: "Admin panel",
    body: "The custom CMS behind the site: content models, editing forms, media handling and publishing, so the team owns the content.",
  },
  {
    title: "Blog management system",
    body: "Draft, edit, categorise, schedule and publish — with SEO fields, reading time and category filters wired into the public blog.",
  },
  {
    title: "Responsive engineering",
    body: "One layout system that holds from a 370px phone to a wide desktop, with the navigation, type scale and grids each adapting per tier.",
  },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <EyebrowBase accent={VIOLET_LIGHT}>{children}</EyebrowBase>
);

export default function YuvabeStudiosCaseStudy() {
  return (
    <div className="relative z-0 bg-primary font-sans">
      <SiteHeader />

      <main className="paddingX pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb current="Yuvabe Studios" />

          {/* ---------- Hero ---------- */}
          <section>
            <div className="max-w-3xl">
              <Eyebrow>Company website · built end to end</Eyebrow>

              <h1 className="mt-4 text-[40px] font-black leading-[1.05] text-white xs:text-[52px] md:text-[66px]">
                Build the <span style={{ color: VIOLET_LIGHT }}>right</span>{" "}
                product faster.
              </h1>

              <p className="mt-6 text-[17px] leading-[30px] text-secondary">
                Clarity for startups moving fast. AI-first execution across
                strategy, design, technology, AI and marketing into one
                connected team — so you can move faster with confidence.
              </p>

              <p className="mt-6 text-[16px] leading-[28px] text-white/70">
                This is my current company&apos;s website, and I developed it{" "}
                <span className="font-semibold text-white">entirely</span> — the
                public site, the admin panel the team uses to update every
                section, and the blog management system behind it.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.yuvabestudios.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-7 py-3 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: VIOLET }}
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
            </div>

            <div className="mt-14">
              <BrowserFrame
                src="/projects/yuvabe-studios/home.webp"
                alt="Yuvabe Studios homepage hero with the Build the right product faster headline"
                label="yuvabestudios.com"
                width={1800}
                height={892}
                priority
              />
            </div>

            <div className="mt-10">
              <StatTiles items={highlights} />
            </div>
          </section>

          {/* ---------- Stack ---------- */}
          <section className="mt-24 border-y border-white/10 py-8">
            <StackRow stack={stack} />
          </section>

          {/* ---------- Positioning ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>What we help you do</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                We help founders make better bets.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                At Yuvabe Studios, we bring together curious minds across
                domains to solve meaningful problems and build solutions that
                create lasting value — from first idea to lasting growth.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/yuvabe-studios/home-section.webp"
                alt="Services overview listing AI-Native Engineering, UI/UX Design, Digital Marketing and Market Research"
                label="yuvabestudios.com"
                width={1800}
                height={890}
              />
            </div>
          </section>

          {/* ---------- Services ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Four disciplines, one system.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Each service gets a numbered, editorial section — capability
                list, supporting imagery and its own entry point — all driven
                from records in the admin panel rather than hard-coded markup.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/yuvabe-studios/servicepage.webp"
                alt="Digital Marketing service section with capability list and campaign imagery"
                label="yuvabestudios.com/services"
                width={1800}
                height={892}
              />
            </div>
          </section>

          {/* ---------- Work ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Work</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Transforming ambitious visions into digital realities.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                A filterable portfolio of everything the studio has shipped —
                Web &amp; Brand, AI &amp; Product, Growth &amp; Marketing — with
                live counts per category that update as new projects are added
                through the panel.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/yuvabe-studios/work.webp"
                alt="Work page with filterable project categories and featured case study"
                label="yuvabestudios.com/work"
                width={1800}
                height={894}
              />
            </div>
          </section>

          {/* ---------- Blog ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Blog management system</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                News and insights, published by the team.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                The blog is fully self-serve. Writers draft in the admin panel,
                set the category, cover image, SEO title and description, then
                publish — the public page picks up the latest post, computes
                reading time and keeps the archive organised without a developer
                in the loop.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/yuvabe-studios/blog.webp"
                alt="Blog landing page with featured article, category and reading time"
                label="yuvabestudios.com/blog"
                width={1800}
                height={891}
              />
            </div>
          </section>

          {/* ---------- Admin panel ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Admin panel</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                The team owns the content.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Rather than a static site that needs a developer for every
                wording change, the whole thing is content-managed. Marketing
                edits, publishes and reorders — the code stays untouched.
                Access is gated behind a Content Studio sign-in restricted to
                Yuvabe Studios team emails.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/yuvabe-studios/admin-login.webp"
                alt="Content Studio admin sign-in screen, restricted to Yuvabe Studios team emails"
                label="Content Studio — admin sign-in"
                width={1800}
                height={889}
              />
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {adminFeatures.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#6b728024] p-7"
                >
                  <h3 className="text-[19px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[26px] text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- Responsive ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Responsive</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Holds together at every width.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Fully responsive across desktop, tablet and mobile. The nav
                collapses to a sheet, the display type steps down, multi-column
                grids reflow to stacks, and the floating header keeps its shape
                on every screen.
              </p>
            </div>

            <div className="mt-12 grid items-start gap-10 sm:grid-cols-2 lg:gap-16">
              <figure className="mx-auto w-full max-w-[420px]">
                <PhoneFrame
                  src="/projects/yuvabe-studios/tab.webp"
                  alt="Yuvabe Studios homepage on a tablet viewport"
                  width={572}
                  height={826}
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Tablet — stacked hero, collapsed navigation
                </figcaption>
              </figure>

              <figure className="mx-auto w-full max-w-[260px]">
                <PhoneFrame
                  src="/projects/yuvabe-studios/mob.webp"
                  alt="Yuvabe Studios about section on a mobile viewport"
                  width={370}
                  height={662}
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Mobile — single column, thumb-reachable actions
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- Contributions ---------- */}
          <section className="mt-24">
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
          <section className="mt-24 rounded-3xl border border-white/10 bg-[#6b728024] px-8 py-14 text-center">
            <h2 className="text-[30px] font-black text-white sm:text-[38px]">
              Want a site your team can actually run?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[28px] text-secondary">
              I build marketing sites with the admin panel included — so
              updating a headline never means opening a ticket.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="rounded-full px-7 py-3 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: VIOLET }}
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
