import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import {
  Breadcrumb,
  BrowserFrame,
  Callout,
  DataTable,
  Eyebrow as EyebrowBase,
  PhoneFrame,
  StackRow,
  StatTiles,
} from "@/app/components/CaseStudy";

export const metadata: Metadata = {
  title:
    "Sri Ayurvedic Vaidya Mitra Case Study | Next.js & Supabase E-commerce — Rooban",
  description:
    "How Sri Ayurvedic Vaidya Mitra was built — a 369-product Ayurvedic dispensary, consultation booking, manual UPI payment flow and admin back office, as a single Next.js application on Supabase.",
  keywords: [
    "Sri Ayurvedic Vaidya Mitra",
    "Next.js Supabase ecommerce",
    "Ayurvedic clinic website development",
    "manual UPI payment flow",
    "consultation booking system",
    "Row Level Security Postgres",
    "Freelance web developer Trichy Pondicherry",
  ],
  alternates: {
    canonical: "https://rooban.info/projects/sri-ayurvedic-vaidya-mitra",
  },
  openGraph: {
    title: "Sri Ayurvedic Vaidya Mitra — Clinic and dispensary in one system",
    description:
      "A 369-product catalogue, consultation booking, manual UPI payments and an admin back office, built as a single Next.js application on Supabase.",
    url: "https://rooban.info/projects/sri-ayurvedic-vaidya-mitra",
    siteName: "Rooban Portfolio",
    images: [
      {
        url: "https://rooban.info/projects/sriayurvedic/homepage.webp",
        width: 1800,
        height: 901,
        alt: "Sri Ayurvedic Vaidya Mitra storefront",
      },
    ],
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Ayurvedic Vaidya Mitra — Clinic and dispensary in one system",
    description:
      "Case study: 369-product catalogue, consultation booking, manual UPI payments and an admin back office on Next.js + Supabase.",
    images: ["https://rooban.info/projects/sriayurvedic/homepage.webp"],
  },
};

/* Brand palette — deep green and saffron, brightened for the dark canvas */
const GREEN = "#15803D";
const GREEN_LIGHT = "#4ADE80";
const SAFFRON = "#F97316";

const IMG = "/projects/sriayurvedic";

const highlights = [
  { value: "369", label: "Products live", sub: "Migrated from WordPress" },
  { value: "573", label: "Product images", sub: "Moved into storage" },
  { value: "22,497", label: "Lines of code", sub: "Single application" },
  { value: "47", label: "API endpoints", sub: "Route handlers" },
  { value: "9", label: "SQL migrations", sub: "19 tables, RLS on all" },
  { value: "36", label: "Automated checks", sub: "Against real Postgres" },
];

const stack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "Supabase Postgres",
  "Zod",
  "Resend",
  "React Hook Form",
  "Zustand",
  "sharp",
];

const scope = [
  {
    title: "Storefront",
    body: "Catalogue with search, faceted filtering, category, brand and concern browsing; product pages; cart and wishlist that survive sign-in; three-layer header with mega menus.",
  },
  {
    title: "Accounts",
    body: "Sign-up with name, mobile, email and password, verified by emailed one-time code. Sign-in by password or code, password recovery, and a customer account area.",
  },
  {
    title: "Orders & payment",
    body: "Server-priced checkout, UPI QR generation, transaction-reference submission with optional screenshot, admin verification, stock reservation and status tracking.",
  },
  {
    title: "Consultations",
    body: "Four offerings, booking with a seven-day lead time, payment before confirmation, and admin verification that confirms the slot in one transaction.",
  },
  {
    title: "Free library",
    body: "Articles, books and videos with type filtering. Metadata is public; the files themselves open only for signed-in readers.",
  },
  {
    title: "Admin back office",
    body: "Products, taxonomy, orders, bookings, articles, users and settings, plus a bulk CSV/XLSX importer that migrates external product images into storage.",
  },
];

const technology: [string, string, string, string][] = [
  [
    "Framework",
    "Next.js (App Router)",
    "16.3.2",
    "Server components keep database access off the client entirely",
  ],
  ["UI", "React", "19.2.8", "Server and client components in one tree"],
  [
    "Language",
    "TypeScript",
    "5",
    "Row types flow from database to component unchanged",
  ],
  [
    "Styling",
    "Tailwind CSS",
    "4",
    "Design tokens declared in CSS, no config file to drift",
  ],
  [
    "Database",
    "Supabase Postgres",
    "2.112.3",
    "Row Level Security enforced at the database, not the app",
  ],
  [
    "Validation",
    "Zod",
    "4.4.3",
    "One schema shared by the browser form and the server handler",
  ],
  [
    "Email",
    "Resend",
    "6.22.0",
    "Verified sending domain; Supabase's own mailer is testing-grade",
  ],
  [
    "Forms",
    "React Hook Form",
    "7.86.0",
    "Uncontrolled inputs, validated by the shared Zod schema",
  ],
  [
    "Client state",
    "Zustand",
    "5.0.15",
    "Guest cart and wishlist persisted before sign-in",
  ],
  [
    "Images",
    "sharp",
    "0.35.3",
    "Icon, badge and social-card generation at build time",
  ],
];

const clients: [string, string, string, string][] = [
  [
    "Public",
    "anon key, no cookies",
    "Catalogue reads on cached pages",
    "Enforced as anonymous",
  ],
  [
    "Request",
    "anon key + session",
    "Cart, orders, bookings, admin reads",
    "Enforced as that user",
  ],
  [
    "Service",
    "service role",
    "Storage writes, imports, auth admin",
    "Bypasses RLS — server only",
  ],
];

const dataModel: [string, string, string][] = [
  [
    "Catalogue",
    "products, product_images, categories, brands, tags, product_tags",
    "1,232",
  ],
  [
    "Commerce",
    "orders, order_items, order_status_history, order_notes, cart_items, wishlist_items",
    "12",
  ],
  ["Clinic", "consultations, consultation_bookings, booking_notes", "7"],
  ["Content", "articles, settings", "1"],
  ["Identity", "profiles", "4"],
];

const sqlFunctions = [
  {
    name: "create_order",
    body: "Prices every line from the products table, applies the shipping rule from settings, and writes the order in one transaction.",
  },
  {
    name: "verify_payment",
    body: "Reserves stock with a guarded update per line; any shortfall rolls the whole verification back. It is idempotent, so a double click cannot double-decrement.",
  },
  {
    name: "create_booking",
    body: "Enforces the seven-day consultation lead time server-side, because the booking endpoint is reachable without the interface.",
  },
  {
    name: "verify_booking_payment",
    body: "Confirms payment and the appointment slot together, and refuses any caller who is not an administrator.",
  },
  {
    name: "product_facets",
    body: "Returns all filter counts in one round trip, since PostgREST cannot express GROUP BY.",
  },
];

const security = [
  "Private files are genuinely private. Payment screenshots and library PDFs live in buckets with no public read policy; access is a short-lived signed URL minted only after the session has been checked.",
  "Uploads are identified by their bytes, not their declared type. A file renamed to .jpg is rejected because the signature is read directly.",
  "Rate limiting on sign-in, sign-up, password recovery and the contact form, per address and per source, so the shared email quota cannot be drained.",
  "The service-role key is server-only and the module carrying it is marked so it cannot be imported into browser code even by accident.",
];

const resources: [string, string, string][] = [
  ["Database", "~1,250 rows", "500 MB"],
  ["File storage", "70.4 MB", "1 GB"],
  ["Email", "Low volume", "3,000 / month"],
];

const outstanding = [
  {
    title: "Product reviews",
    status: "Deferred",
    body: "Verified-purchase reviews need order volume to be worth building; empty stars on 369 products read worse than none. Google Business Profile reviews are the higher-value target first.",
  },
  {
    title: "WhatsApp notifications",
    status: "Costed",
    body: "Roughly ₹30 per month at current volume, with no DLT registration required, unlike SMS. Needs Meta business verification and a dedicated number.",
  },
  {
    title: "Three dosage categories",
    status: "Blocked",
    body: "Granule, Kwatham and a Tablets category separate from Gulika do not exist yet. Splitting the latter means reassigning 116 products.",
  },
  {
    title: "Google Business Profile",
    status: "Client action",
    body: "The single largest lever for local ranking, and outside the codebase. The map coordinates in the site should be replaced with the exact pin once claimed.",
  },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <EyebrowBase accent={GREEN_LIGHT}>{children}</EyebrowBase>
);

const SectionHeading = ({
  num,
  eyebrow,
  title,
  children,
}: {
  num: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) => (
  <div className="max-w-3xl">
    <div className="flex items-baseline gap-3">
      <span
        className="text-[13px] font-bold tabular-nums"
        style={{ color: SAFFRON }}
      >
        {num}
      </span>
      <Eyebrow>{eyebrow}</Eyebrow>
    </div>
    <h2 className="mt-3 text-[32px] font-black leading-tight text-white sm:text-[42px]">
      {title}
    </h2>
    {children && (
      <div className="mt-5 space-y-4 text-[17px] leading-[30px] text-secondary">
        {children}
      </div>
    )}
  </div>
);

export default function SriAyurvedicCaseStudy() {
  return (
    <div className="relative z-0 bg-primary font-sans">
      <SiteHeader />

      <main className="paddingX pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb current="Sri Ayurvedic Vaidya Mitra" />

          {/* ---------- Hero ---------- */}
          <section>
            <div className="max-w-3xl">
              <Eyebrow>Ayurvedic clinic · online dispensary</Eyebrow>

              <h1 className="mt-4 text-[38px] font-black leading-[1.06] text-white xs:text-[48px] md:text-[60px]">
                Sri Ayurvedic{" "}
                <span style={{ color: GREEN_LIGHT }}>Vaidya Mitra</span>
              </h1>

              <p className="mt-6 text-[17px] leading-[30px] text-secondary">
                An Ayurvedic clinic and online dispensary platform — catalogue,
                consultation booking, manual UPI payments and an admin back
                office — built as a single Next.js application.
              </p>

              <dl className="mt-8 space-y-2 text-[15px]">
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 text-secondary">Client</dt>
                  <dd className="text-white/85">
                    Sri Ayurvedic Vaidya Mitra, Srirangam, Trichy
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 text-secondary">Live at</dt>
                  <dd>
                    <a
                      href="https://www.sriayurvedicvaidyamitra.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
                      style={{ color: GREEN_LIGHT }}
                    >
                      www.sriayurvedicvaidyamitra.com
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 text-secondary">Status</dt>
                  <dd className="text-white/85">Deployed</dd>
                </div>
              </dl>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.sriayurvedicvaidyamitra.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-7 py-3 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: GREEN }}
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
                src={`${IMG}/homepage.webp`}
                alt="Sri Ayurvedic Vaidya Mitra storefront homepage with product carousel and category navigation"
                label="sriayurvedicvaidyamitra.com"
                width={1800}
                height={901}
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

          {/* ---------- 01 Overview ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="01"
              eyebrow="Overview"
              title="Two jobs, one system."
            >
              <p>
                Sri Ayurvedic Vaidya Mitra is a registered Ayurvedic clinic and
                dispensary in Srirangam, Trichy, founded by Mrs. T. Mari Sri,
                with consultations given by Dr. R. Balamurgan, BAMS. The
                practice needed one system to do two jobs that are usually
                separate: sell classical Ayurvedic medicines online, and take
                bookings for clinical consultation.
              </p>
              <p>
                The result is a single Next.js application backed by Supabase
                for database, file storage and authentication, with Resend for
                transactional email. It carries a 369-product catalogue imported
                from the practice&apos;s previous WordPress site, four
                consultation offerings, a manual UPI payment flow with admin
                verification, a gated content library, and an admin back office
                covering every one of those.
              </p>
            </SectionHeading>

            <div className="mt-10">
              <Callout accent={SAFFRON} title="Payments without a gateway">
                The customer pays by UPI to the shop&apos;s own VPA and submits
                the transaction reference; an administrator verifies it against
                the bank statement, which is the moment stock is reserved. This
                was a deliberate constraint of the brief — no gateway fees, no
                settlement delay — and it shapes the order flow throughout.
              </Callout>
            </div>

            <div className="mt-10">
              <BrowserFrame
                src={`${IMG}/about.webp`}
                alt="About page introducing the practice, its founder and consulting physician"
                label="sriayurvedicvaidyamitra.com/about"
                width={1800}
                height={890}
              />
            </div>
          </section>

          {/* ---------- 02 Scope ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="02"
              eyebrow="Scope"
              title="What was delivered."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {scope.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#6b728024] p-7"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[19px] font-bold text-white">
                      {item.title}
                    </h3>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${GREEN}33`,
                        color: GREEN_LIGHT,
                      }}
                    >
                      Delivered
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-[26px] text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <figure>
                <BrowserFrame
                  src={`${IMG}/productpage.webp`}
                  alt="Product detail page with pricing, description and add to cart"
                  label="Product page"
                  width={1800}
                  height={894}
                />
                <figcaption className="mt-3 text-[14px] text-secondary">
                  Catalogue — 369 products across categories, brands and
                  concerns
                </figcaption>
              </figure>
              <figure>
                <BrowserFrame
                  src={`${IMG}/account.webp`}
                  alt="Customer account area showing orders and profile details"
                  label="Customer account"
                  width={1800}
                  height={879}
                />
                <figcaption className="mt-3 text-[14px] text-secondary">
                  Accounts — sign-up verified by emailed one-time code
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- Orders & payment ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="03"
              eyebrow="Orders & payment"
              title="Pay by UPI, verified by hand."
            >
              <p>
                Checkout prices every line on the server, generates a UPI QR for
                the shop&apos;s own VPA, and takes the transaction reference
                back from the customer with an optional screenshot. Nothing is
                reserved until an administrator matches that reference against
                the bank statement.
              </p>
            </SectionHeading>

            <div className="mt-10">
              <BrowserFrame
                src={`${IMG}/manualpayment.webp`}
                alt="Checkout payment step with UPI QR code, order summary and transaction reference form"
                label="Checkout — payment step"
                width={1800}
                height={887}
              />
              <p className="mt-3 text-[13px] text-secondary">
                The live UPI ID and QR are masked in this screenshot.
              </p>
            </div>
          </section>

          {/* ---------- Consultations ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="04"
              eyebrow="Consultations"
              title="Booking, with the clinic's rules enforced."
            >
              <p>
                Four consultation offerings, a seven-day booking lead time, and
                payment before confirmation. The lead time lives in the database
                rather than the form, because the booking endpoint is reachable
                without the interface.
              </p>
            </SectionHeading>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <figure>
                <BrowserFrame
                  src={`${IMG}/consultation.webp`}
                  alt="Consultation offerings page listing the four available consultation types"
                  label="Consultations"
                  width={1800}
                  height={756}
                />
                <figcaption className="mt-3 text-[14px] text-secondary">
                  Four offerings, each priced and bookable
                </figcaption>
              </figure>
              <figure>
                <BrowserFrame
                  src={`${IMG}/bookingform.webp`}
                  alt="Consultation booking form with preferred date, time slot and concern description"
                  label="Booking form"
                  width={1800}
                  height={891}
                />
                <figcaption className="mt-3 text-[14px] text-secondary">
                  Seven-day lead time surfaced in the form, enforced in SQL
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- 05 Admin back office ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="05"
              eyebrow="Admin back office"
              title="Where the shop is actually run."
            >
              <p>
                One dashboard covers everything that needs attention: products,
                taxonomy, orders, bookings, articles, users and settings. Stock
                alerts, pending UPI verifications and unconfirmed consultations
                surface on the landing screen rather than waiting to be found.
              </p>
            </SectionHeading>

            <div className="mt-10 space-y-10">
              <figure>
                <BrowserFrame
                  src={`${IMG}/admin.webp`}
                  alt="Admin dashboard showing product, order, revenue and booking counters with recent orders and stock alerts"
                  label="Admin — dashboard"
                  width={1800}
                  height={892}
                />
                <figcaption className="mt-3 text-[14px] text-secondary">
                  Counters for pending payments, low stock and unconfirmed
                  bookings — the queues an administrator works through
                </figcaption>
              </figure>

              <figure>
                <BrowserFrame
                  src={`${IMG}/manageproduct.webp`}
                  alt="Admin product management table with search, stock filter, SKU, category, price and featured flags"
                  label="Admin — products"
                  width={1800}
                  height={892}
                />
                <figcaption className="mt-3 text-[14px] text-secondary">
                  All 369 products, searchable by name, SKU or brand — with the
                  bulk CSV/XLSX importer that migrated them in
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- 06 Technology ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="06"
              eyebrow="Technology"
              title="Every choice, and why."
            />
            <div className="mt-10">
              <DataTable
                headers={["Layer", "Choice", "Version", "Why"]}
                rows={technology.map((r) => [...r])}
              />
            </div>
          </section>

          {/* ---------- 07 Architecture ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="07"
              eyebrow="Architecture"
              title="No component touches the database."
            >
              <p>
                Pages and route handlers call a service, and services map
                snake_case database rows onto the domain shapes components
                render. That boundary is what allowed the entire backend to be
                moved from MongoDB to Supabase mid-project without editing a
                single component.
              </p>
            </SectionHeading>

            <h3 className="mt-10 text-[20px] font-bold text-white">
              Three database clients
            </h3>
            <p className="mt-3 max-w-3xl text-[16px] leading-[28px] text-secondary">
              Supabase is reached through three separate clients, and choosing
              the wrong one fails quietly rather than loudly — which is
              precisely why they are kept distinct.
            </p>

            <div className="mt-6">
              <DataTable
                headers={["Client", "Credentials", "Used for", "Security"]}
                rows={clients.map((r) => [...r])}
              />
            </div>

            <div className="mt-8">
              <Callout accent={GREEN_LIGHT} title="Why the public client exists">
                A call that reads cookies inside a cached page throws at request
                time, taking the page down. Catalogue reads therefore use a
                client that cannot read cookies at all, which makes the mistake
                impossible rather than merely discouraged.
              </Callout>
            </div>
          </section>

          {/* ---------- 08 Data model ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="08"
              eyebrow="Data model"
              title="Nineteen tables, all with RLS."
            >
              <p>
                Nineteen tables across nine migrations, every one with Row Level
                Security enabled. Access rules live in the database, so a query
                issued from anywhere — the application, a script, a leaked key —
                is subject to the same policy.
              </p>
            </SectionHeading>

            <div className="mt-10">
              <DataTable
                headers={["Domain", "Tables", "Live rows"]}
                rows={dataModel.map(([domain, tables, rows]) => [
                  domain,
                  <span key={`${domain}-t`} className="font-mono text-[13px]">
                    {tables}
                  </span>,
                  <span
                    key={`${domain}-r`}
                    className="tabular-nums text-white/85"
                  >
                    {rows}
                  </span>,
                ])}
              />
            </div>

            <h3 className="mt-12 text-[20px] font-bold text-white">
              Business logic in SQL
            </h3>
            <p className="mt-3 max-w-3xl text-[16px] leading-[28px] text-secondary">
              Sixteen database functions hold the rules that must not be
              influenced by a browser. The client sends product identifiers and
              quantities and nothing else — no prices, no totals.
            </p>

            <ul className="mt-6 space-y-4">
              {sqlFunctions.map((fn) => (
                <li
                  key={fn.name}
                  className="rounded-2xl border border-white/10 bg-[#6b728024] p-6"
                >
                  <code
                    className="font-mono text-[14px] font-semibold"
                    style={{ color: GREEN_LIGHT }}
                  >
                    {fn.name}
                  </code>
                  <p className="mt-2 text-[15px] leading-[26px] text-secondary">
                    {fn.body}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- 09 Security ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="09"
              eyebrow="Security"
              title="Hiding an interface is never the control."
            />

            <div className="mt-10">
              <Callout accent={SAFFRON}>
                Administrator status is read from the database on every request,
                never from a token claim, and is checked in three independent
                places: the admin layout guard, each admin route handler, and
                the RLS policies beneath both.
              </Callout>
            </div>

            <ul className="mt-8 space-y-4">
              {security.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-[16px] leading-[28px] text-white/80"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: GREEN_LIGHT }}
                  />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- 10 Verification ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="10"
              eyebrow="Verification"
              title="Types and lint meant very little here."
            >
              <p>
                Type-checking and linting pass, but on this project they proved
                to mean very little on their own: every defect that mattered —
                storage permissions, a missing join modifier, cookies in a
                cached page, an unconfigured image host — passed both cleanly
                and appeared only against the real service.
              </p>
              <p>
                Two habits followed from that. Database logic is exercised by{" "}
                <code className="font-mono text-[15px] text-white/90">
                  npm run db:verify
                </code>
                , which applies all nine migrations to an in-process Postgres
                and runs 36 checks over pricing, stock reservation, idempotency,
                authorisation and booking rules — it has caught real defects
                before deployment. Everything else is verified by exercising the
                actual endpoint against the live project and confirming the row
                or object exists, including a full customer journey from sign-up
                through payment.
              </p>
            </SectionHeading>
          </section>

          {/* ---------- 11 Discoverability ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="11"
              eyebrow="Discoverability"
              title="Structured for local search."
            >
              <p>
                The highest-intent queries for this practice are geographic.
                Pages carry MedicalClinic and Physician structured data with
                address, opening hours and credentials, which is what makes a
                clinic eligible for a local map result rather than appearing as
                an anonymous shop.
              </p>
              <p>
                The sitemap covers 492 URLs and regenerates daily; robots rules
                exclude private and duplicate paths; product pages carry Product
                markup with images, price and availability. Analytics is wired
                through the Google tag, loaded after hydration so it never
                delays first paint.
              </p>
            </SectionHeading>

            <div className="mt-10">
              <Callout accent={SAFFRON} title="A note on ratings">
                The catalogue shipped with 42 seeded star ratings left over from
                sample data. These were published to Google as review markup,
                which breaches the review-snippet policy and risks a manual
                penalty. They were cleared, and the seed source was changed so
                they cannot return. Ratings will appear when real customers
                leave them.
              </Callout>
            </div>
          </section>

          {/* ---------- 12 Responsive ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="12"
              eyebrow="Responsive"
              title="Holds together at every width."
            >
              <p>
                The three-layer header collapses to a sheet, the product grid
                reflows to a single column, and checkout stays usable on a phone
                — where most of this catalogue&apos;s traffic lands.
              </p>
            </SectionHeading>

            <div className="mt-12 grid items-start gap-10 sm:grid-cols-2 lg:gap-16">
              <figure className="mx-auto w-full max-w-[420px]">
                <PhoneFrame
                  src={`${IMG}/tab.webp`}
                  alt="Storefront on a tablet viewport"
                  width={570}
                  height={827}
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Tablet
                </figcaption>
              </figure>
              <figure className="mx-auto w-full max-w-[260px]">
                <PhoneFrame
                  src={`${IMG}/mob.webp`}
                  alt="Storefront on a mobile viewport"
                  width={396}
                  height={852}
                />
                <figcaption className="mt-4 text-center text-[14px] text-secondary">
                  Mobile
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- 13 Operations ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="13"
              eyebrow="Operations"
              title="Running it, and what it costs."
            >
              <p>
                Deployed on Vercel against the production Supabase project, with
                a verified sending domain for transactional mail. Eleven
                maintenance scripts cover the work that recurs: migration
                verification, seed regeneration, WooCommerce conversion,
                taxonomy seeding, icon and social-card generation, image
                optimisation and a live email delivery test.
              </p>
            </SectionHeading>

            <div className="mt-10">
              <DataTable
                headers={["Resource", "In use", "Free-tier limit"]}
                rows={resources.map((r) => [...r])}
              />
            </div>

            <div className="mt-8">
              <Callout accent={SAFFRON} title="The one real exposure">
                The Supabase free tier includes no backups. The catalogue,
                taxonomy, orders and customer accounts have no recovery point if
                the project is lost. A scheduled export, or the paid tier&apos;s
                daily backups, is the recommended next step before the store is
                promoted.
              </Callout>
            </div>
          </section>

          {/* ---------- 14 Outstanding ---------- */}
          <section className="mt-24">
            <SectionHeading
              num="14"
              eyebrow="Outstanding"
              title="Deferred, with the reasoning recorded."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {outstanding.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#6b728024] p-7"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[19px] font-bold text-white">
                      {item.title}
                    </h3>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/70">
                      {item.status}
                    </span>
                  </div>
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
              Have a business that needs more than a brochure?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[28px] text-secondary">
              Catalogues, bookings, payments and the back office to run them —
              designed, built and deployed as one system.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="rounded-full px-7 py-3 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: GREEN }}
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
