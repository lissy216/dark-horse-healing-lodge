import Link from "next/link";

// The frame and text styles shared by this site's policy pages, and the list the
// footer reads. When a policy changes, change the date on its own page. The pages
// describe what the site really does, so update them when a form, an embed, a
// cookie or a payment rule changes. The company is named on these pages only.

export const POLICIES = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/dmca", label: "DMCA Policy" },
  { href: "/acceptable-use", label: "Acceptable Use Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/refunds", label: "Refund Policy" },
  { href: "/cookies", label: "Cookies Policy" },
];

const linkClass = "text-gold underline underline-offset-4 hover:text-cream transition-colors";

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={linkClass} {...newTab}>
      {children}
    </a>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-gold text-xl uppercase tracking-[0.1em] mt-12 mb-4">{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-cream/85 text-base leading-[1.85] font-light mb-4">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 mb-4 marker:text-gold">{children}</ul>;
}

export function LI({ children }: { children: React.ReactNode }) {
  return <li className="text-cream/85 text-base leading-[1.85] font-light mb-2">{children}</li>;
}

export default function PolicyPage({
  title,
  date,
  children,
}: {
  title: string;
  date: string;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-20 pb-12 break-words">
      <h1 className="font-serif text-cream text-2xl sm:text-4xl uppercase tracking-[0.12em] mb-6">
        {title}
      </h1>
      <p className="text-cream/70 text-sm mb-2">Effective date: {date}</p>
      <p className="text-cream/70 text-sm leading-relaxed">
          Covers: this website, darkhorsehealinglodge.com. Operated by The 8th Fire, Inc., an Ontario, Canada
          corporation, which is the “we” on this page.
      </p>
      <div className="w-24 h-px bg-gold mt-8" />
      {children}
    </section>
  );
}
