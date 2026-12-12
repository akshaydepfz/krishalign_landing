import Link from "next/link";
import { ecosystemChainLinks } from "@/lib/deliveryAdmin";
import { routes } from "@/lib/routes";

export function ConnectedChainSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Connected Ecosystem
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Supporting Every Link in the Chain
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Responsible data privacy and transparent order clarity across farmers,
            partners, and customers.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {ecosystemChainLinks.map((link) => (
            <li
              key={link.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-primary">{link.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {link.description}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4">
          <Link
            href={routes.digitalEcosystemEarlyAccess}
            className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
          >
            Register for Early Access
          </Link>
          <Link
            href={routes.founderConnect}
            className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:border-primary transition-colors duration-state-change"
          >
            Digital & Enquiries
          </Link>
        </div>
      </div>
    </section>
  );
}