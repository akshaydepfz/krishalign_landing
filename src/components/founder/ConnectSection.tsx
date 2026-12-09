import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { homeSections } from "@/lib/routes";

const connectLinks = [
  {
    href: "https://www.linkedin.com",
    icon: "person",
    label: "LinkedIn",
    highlight: false,
    external: true,
  },
  {
    href: "#research",
    icon: "biotech",
    label: "Research Collaboration",
    highlight: false,
    external: false,
  },
  {
    href: "#investment",
    icon: "trending_up",
    label: "Investment Opportunities",
    highlight: false,
    external: false,
  },
  {
    href: homeSections.partnerships,
    icon: "handshake",
    label: "Strategic Partnerships",
    highlight: false,
    external: false,
  },
  {
    href: "#enquiries",
    icon: "public",
    label: "International Business Enquiries",
    highlight: true,
    external: false,
  },
] as const;

export function ConnectSection() {
  return (
    <section id="connect" className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Executive Office
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Connect With the Founder
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {connectLinks.map((item) => {
            const className = item.highlight
              ? "bg-primary text-on-primary rounded-DEFAULT p-5 flex flex-col justify-between gap-4 min-h-[140px] hover:bg-surface-dark transition-colors duration-state-change"
              : "bg-surface-container-low border border-outline-variant hover:border-primary rounded-DEFAULT p-5 flex flex-col justify-between gap-4 min-h-[140px] transition-colors duration-state-change";

            const content = (
              <>
                <MaterialIcon
                  name={item.icon}
                  className={`text-headline-sm ${item.highlight ? "text-accent" : "text-primary"}`}
                />
                <span
                  className={`font-headline text-title-md ${item.highlight ? "text-on-primary" : "text-primary"}`}
                >
                  {item.label}
                </span>
              </>
            );

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {content}
                </a>
              );
            }

            return (
              <Link key={item.label} href={item.href} className={className}>
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}