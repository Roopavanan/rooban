import Image from "next/image";
import Link from "next/link";

/**
 * Shared presentational shells for the /projects/[slug] case study pages.
 * Server components — no state, no hooks.
 */

export const PhoneFrame = ({
  src,
  alt,
  priority = false,
  width = 900,
  height = 1950,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  /** intrinsic size of the screenshot — pass the real values to avoid layout shift */
  width?: number;
  height?: number;
}) => (
  <div className="rounded-[2.2rem] border border-white/10 bg-[#0c0b1c] p-2 shadow-card">
    <div className="overflow-hidden rounded-[1.7rem] bg-black">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 768px) 80vw, 320px"
        className="h-auto w-full"
      />
    </div>
  </div>
);

export const BrowserFrame = ({
  src,
  alt,
  label,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  priority?: boolean;
}) => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0b1c] shadow-card">
    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
      <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
      <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      <span className="ml-3 truncate text-[12px] text-secondary">{label}</span>
    </div>
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes="(max-width: 1024px) 100vw, 1100px"
      className="h-auto w-full"
    />
  </div>
);

export const Eyebrow = ({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent: string;
}) => (
  <p
    className="text-[13px] font-semibold uppercase tracking-[0.18em]"
    style={{ color: accent }}
  >
    {children}
  </p>
);

export const StatTiles = ({
  items,
}: {
  items: { value: string; label: string; sub: string }[];
}) => (
  <dl className={`grid gap-4 ${items.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
    {items.map((item) => (
      <div
        key={item.label}
        className="rounded-2xl border border-white/10 bg-[#6b728024] px-4 py-5"
      >
        <dt className="text-[26px] font-bold text-white">{item.value}</dt>
        <dd className="mt-1 text-[13px] font-medium text-white/80">
          {item.label}
        </dd>
        <dd className="mt-0.5 text-[12px] text-secondary">{item.sub}</dd>
      </div>
    ))}
  </dl>
);

export const StackRow = ({ stack }: { stack: string[] }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
    <span className="mr-2 text-[13px] uppercase tracking-wider text-secondary">
      Built with
    </span>
    {stack.map((tech) => (
      <span
        key={tech}
        className="rounded-full border border-white/10 bg-[#6b728024] px-4 py-1.5 text-[14px] text-white/85"
      >
        {tech}
      </span>
    ))}
  </div>
);

export const Breadcrumb = ({ current }: { current: string }) => (
  <nav
    aria-label="Breadcrumb"
    className="mb-10 flex items-center gap-2 text-sm text-secondary"
  >
    <Link href="/" className="transition hover:text-white">
      Home
    </Link>
    <span>/</span>
    <Link href="/#project" className="transition hover:text-white">
      Projects
    </Link>
    <span>/</span>
    <span className="text-white">{current}</span>
  </nav>
);
