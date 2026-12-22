import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";

export const metadata = {
  title:
    "The Overlooked Security Flaw in Front-End Animations | Yuvabe Studios",
  description:
    "Front-end animations can expose sensitive user states through timing side-channel leaks. Learn how to secure UI animations using constant timing and secure validation patterns.",
};

export default function BlogPost() {
  return (
    <div className="bg-void-900">
      <SiteHeader />
      <article className="min-h-screen px-5 pb-20 pt-32 sm:px-6">
      <div className="max-w-3xl mx-auto text-white">

        {/* Breadcrumb */}
        <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
          <Link href="/" className="hover:text-white">Home</Link> /{" "}
          <Link href="/blog" className="hover:text-white">Blog</Link>
        </div>

        {/* Title */}
        <h1 className="mb-4 font-display text-[32px] font-black leading-tight text-white sm:text-[44px]">
          Front-End Animation Security: The Hidden Timing Leak
        </h1>


        {/* Intro */}
        <p className="text-lg text-secondary leading-8 mb-6">
          Motion design makes interfaces feel alive — buttons fade in, forms
          animate on validation, and loaders shimmer during network requests.
          But poorly implemented animations can expose sensitive user states
          through timing differences known as <strong>side-channel leaks</strong>.
        </p>

        <h2 className="mb-4 mt-10 font-display text-[21px] font-bold text-white">
          Quick Answer
        </h2>

        <p className="text-secondary leading-8">
          Front-end animations can leak sensitive data when success and error
          states animate at different speeds. Developers should standardize
          animation durations, debounce validation events, and pad response
          timing to maintain UI timing parity.
        </p>

        {/* Section */}
        <h2 className="mb-4 mt-10 font-display text-[21px] font-bold text-white">
          Why Animation Timing Can Be a Security Risk
        </h2>

        <p className="text-secondary leading-8 mb-6">
          If an animation finishes faster for a successful login than for an
          invalid one, attackers can infer internal logic simply by measuring
          response timing. These timing differences can reveal:
        </p>

        <ul className="list-disc pl-6 text-secondary space-y-2">
          <li>Email or username existence</li>
          <li>Password correctness</li>
          <li>Cached vs new user states</li>
          <li>Role-based access (admin vs user)</li>
        </ul>

        <p className="text-secondary mt-6">
          This class of vulnerabilities is known as a{" "}
          <a
            href="https://owasp.org/www-community/attacks/Timing_Attack"
            target="_blank"
            className="text-blue-400 hover:underline"
          >
            timing side-channel attack
          </a>{" "}
          according to OWASP security guidance.
        </p>

        {/* Section */}
        <h2 className="mb-4 mt-10 font-display text-[21px] font-bold text-white">
          Common Animation Timing Leaks
        </h2>

        <ul className="list-disc pl-6 text-secondary space-y-4">
          <li>
            <strong>Inline validation animations</strong> — success and error
            feedback animations run at different speeds.
          </li>

          <li>
            <strong>Password strength meters</strong> — stronger passwords take
            longer to evaluate, revealing password characteristics.
          </li>

          <li>
            <strong>Email existence validation</strong> — faster responses for
            existing accounts enable account enumeration.
          </li>

          <li>
            <strong>Skeleton loaders</strong> — cached content loads faster than
            uncached content.
          </li>
        </ul>

        {/* Section */}
        <h2 className="mb-4 mt-10 font-display text-[21px] font-bold text-white">
          Secure Animation Design Patterns
        </h2>

        <p className="text-secondary mb-4">
          Follow these patterns to secure motion-rich interfaces:
        </p>

        <ul className="list-disc pl-6 text-secondary space-y-2">
          <li>Use identical animation duration for all outcomes</li>
          <li>Debounce validation inputs</li>
          <li>Pad server responses to constant timing</li>
          <li>Delay UI state changes when showing validation results</li>
          <li>Move heavy computation to Web Workers</li>
        </ul>

        <p className="text-secondary mt-6">
          You can analyze animation timing differences using{" "}
          <a
            href="https://developer.chrome.com/docs/devtools/performance/"
            target="_blank"
            className="text-blue-400 hover:underline"
          >
            Chrome DevTools Performance tools
          </a>.
        </p>

        {/* Conclusion */}
        <h2 className="mb-4 mt-10 font-display text-[21px] font-bold text-white">
          Conclusion
        </h2>

        <p className="text-secondary leading-8">
          Animations should delight users — not expose sensitive information.
          By enforcing timing parity and secure validation patterns,
          developers can design interfaces that are both beautiful and secure.
        </p>

        {/* CTA */}
        

      </div>
      </article>
      <SiteFooter />
    </div>
  );
}