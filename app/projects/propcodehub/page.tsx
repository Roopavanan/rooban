import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import {
  Breadcrumb,
  BrowserFrame,
  Eyebrow as EyebrowBase,
  StackRow,
  StatTiles,
} from "@/app/components/CaseStudy";

export const metadata: Metadata = {
  title: "PropCodeHub Case Study | React + Vite & Supabase — Rooban",
  description:
    "How PropCodeHub was built — verified prop firm discount codes, a side-by-side firm comparison, and a consistency calculator. Case study covering the React + Vite front end, Supabase backend and SEO strategy.",
  keywords: [
    "PropCodeHub case study",
    "prop firm discount codes website",
    "React Vite Supabase project",
    "affiliate website development",
    "SEO website developer",
    "Frontend developer Pondicherry",
  ],
  alternates: {
    canonical: "https://rooban.info/projects/propcodehub",
  },
  openGraph: {
    title: "PropCodeHub — Find the best prop firm discount codes",
    description:
      "Verified promo codes, firm comparison and a consistency calculator for traders. Built with React + Vite and Supabase.",
    url: "https://rooban.info/projects/propcodehub",
    siteName: "Rooban Portfolio",
    images: [
      {
        url: "https://rooban.info/projects/propcodehub/hero.webp",
        width: 1800,
        height: 824,
        alt: "PropCodeHub landing page",
      },
    ],
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "PropCodeHub — Find the best prop firm discount codes",
    description:
      "Case study: verified promo codes, firm comparison and a consistency calculator, built on React + Vite and Supabase.",
    images: ["https://rooban.info/projects/propcodehub/hero.webp"],
  },
};

/* PropCodeHub brand palette — electric blue on near-black */
const BLUE = "#1A8CFF";

const highlights = [
  { value: "15+", label: "Verified codes", sub: "Checked and dated" },
  { value: "5", label: "Prop firms", sub: "Forex · Futures · Stocks" },
  { value: "12%", label: "Avg. savings", sub: "On challenge fees" },
  { value: "10K+", label: "Traders helped", sub: "And counting" },
];

const stack = [
  "React",
  "Vite",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Technical SEO",
  "Schema.org",
];

const contributions = [
  {
    title: "Code vault",
    body: "A filterable directory of verified promo codes with reveal-on-click, per-firm detail pages, and category filters for forex, futures and stocks.",
  },
  {
    title: "Comparison engine",
    body: "A sortable table that puts firms and challenges side by side — rank, reviews, country, assets, platforms, max allocation and current promo.",
  },
  {
    title: "Consistency calculator",
    body: "A small client-side tool that checks whether a trader's largest winning day stays inside the 30% rule most prop firms enforce.",
  },
  {
    title: "Supabase backend",
    body: "Firms, challenges, codes and copy counts modelled in Postgres, with row level security and realtime reads driving the live counters.",
  },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <EyebrowBase accent={BLUE}>{children}</EyebrowBase>
);

export default function PropCodeHubCaseStudy() {
  return (
    <div className="relative z-0 bg-primary font-sans">
      <SiteHeader />

      <main className="paddingX pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb current="PropCodeHub" />

          {/* ---------- Hero ---------- */}
          <section>
            <div className="max-w-3xl">
              <Eyebrow>Verified savings · for traders</Eyebrow>

              <h1 className="mt-4 text-[38px] font-black leading-[1.07] text-white xs:text-[48px] md:text-[62px]">
                Find the Best Prop Firm{" "}
                <span style={{ color: BLUE }}>Discount Codes</span> for Traders
              </h1>

              <p className="mt-6 text-[17px] leading-[30px] text-secondary">
                Find verified prop firm promo codes, challenge discounts, and
                detailed reviews of the best proprietary trading firms. Save
                money on challenge fees and choose the right prop firm for your
                trading journey.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.propcodehub.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-7 py-3 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: BLUE }}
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
                src="/projects/propcodehub/hero.webp"
                alt="PropCodeHub landing page with hero headline and key stats"
                label="propcodehub.com"
                width={1800}
                height={824}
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

          {/* ---------- Codes ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>The code vault</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Best Prop Firm Discount Codes
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Compare verified prop firm discount codes. Click any firm to see
                full details, rules, and exclusive promo codes — filtered by
                forex, futures or stocks, with trending codes surfaced up top.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/propcodehub/codes.webp"
                alt="Discount codes directory with trending codes and firm cards"
                label="propcodehub.com/codes"
                width={1800}
                height={836}
              />
            </div>
          </section>

          {/* ---------- Compare ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Comparison engine</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Compare Prop Firms
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Find the perfect prop firm for your trading style. Compare firms
                and challenges side by side — rank, reviews, country, years in
                operation, assets, platforms, max allocation and live promos, in
                one sortable table.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/propcodehub/compare.webp"
                alt="Prop firm comparison table with ratings, countries and promos"
                label="propcodehub.com/compare"
                width={1800}
                height={850}
              />
            </div>
          </section>

          {/* ---------- Calculator ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Free tool</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Consistency Calculator
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Check if your trading results pass prop firm consistency rules.
                Your largest winning day should not exceed 30% of your total
                profit — three inputs, an instant verdict, and a reason for
                traders to come back.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/propcodehub/consistency-calculator.webp"
                alt="Consistency calculator form with trading days, total profit and largest winning day"
                label="propcodehub.com/calculator"
                width={1800}
                height={813}
              />
            </div>
          </section>

          {/* ---------- Live counters ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Featured discount codes</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Live counters, real proof.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                Save on challenge fees with verified promo codes from the top
                prop firms. Every card tracks how many traders copied it, so
                social proof updates itself instead of being hard-coded.
              </p>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src="/projects/propcodehub/counter.webp"
                alt="Featured discount code cards with reveal buttons and live copy counters"
                label="propcodehub.com"
                width={1800}
                height={837}
              />
            </div>
          </section>

          {/* ---------- SEO ---------- */}
          <section className="mt-24">
            <div className="max-w-2xl">
              <Eyebrow>Search</Eyebrow>
              <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
                Built to be found.
              </h2>
              <p className="mt-5 text-[17px] leading-[30px] text-secondary">
                The whole site is an SEO play — the traffic is the product. Each
                firm gets its own indexable page, structured data describes the
                offers, and the copy is written around the queries traders
                actually search.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Per-firm pages",
                  body: "Every prop firm has a dedicated URL with its own title, description and canonical, so long-tail searches land on the right page.",
                },
                {
                  title: "Structured data",
                  body: "Schema.org markup for offers, ratings and FAQs, so results can show rich snippets instead of a plain blue link.",
                },
                {
                  title: "Fast by default",
                  body: "Vite builds, code splitting and lazy-loaded imagery keep Core Web Vitals green on mobile, where most of the traffic lands.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#6b728024] p-7"
                >
                  <h3 className="text-[18px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[26px] text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- Contributions ---------- */}
          <section className="mt-24">
            <Eyebrow>My role</Eyebrow>
            <h2 className="mt-3 text-[34px] font-black leading-tight text-white sm:text-[44px]">
              What I built.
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
              Need a site that earns its traffic?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[28px] text-secondary">
              I build content-driven products where the front end, the data
              model and the SEO are designed together — not bolted on after.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="rounded-full px-7 py-3 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: BLUE }}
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
