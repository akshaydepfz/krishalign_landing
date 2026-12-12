import Link from "next/link";
import { directChannels } from "@/lib/contact";
import { routes } from "@/lib/routes";

const hrefByKey = {
  founderConnect: routes.founderConnect,
  investorAccess: routes.investorAccess,
  farmerJoin: routes.farmerJoin,
  careers: routes.careers,
} as const;

export function DirectEnquiryChannelsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Direct Channels
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Dedicated Pathways Across the Ecosystem.
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
          {directChannels.map((channel) => (
            <li
              key={channel.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-accent">
                {channel.eyebrow}
              </span>
              <h3 className="font-headline text-title-lg text-primary">
                {channel.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant flex-1">
                {channel.description}
              </p>
              <Link
                href={hrefByKey[channel.hrefKey]}
                className="font-label text-label-md text-primary underline underline-offset-4 hover:text-secondary transition-colors w-fit"
              >
                {channel.cta}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}