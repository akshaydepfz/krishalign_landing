import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import {
  contactHeroCopy,
  contactHeroHighlights,
} from "@/lib/contact";
import { routes } from "@/lib/routes";

export function ContactHeroSection() {
  return (
    <section className="bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              {contactHeroCopy.eyebrow}
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            {contactHeroCopy.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            {contactHeroCopy.description}
          </p>
          <Link
            href={routes.enquiryForm}
            className="inline-flex w-fit px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Partner With Us
          </Link>
        </div>
        <ul className="lg:col-span-6 grid grid-cols-2 gap-4 list-none p-0 m-0">
          {contactHeroHighlights.map((item) => (
            <li
              key={item.label}
              className="relative h-36 rounded-md overflow-hidden border border-on-primary/25 bg-surface-dark/40 p-4 flex flex-col justify-end gap-1"
            >
              <MaterialIcon name={item.icon} className="text-accent text-title-lg" />
              <span className="font-headline text-label-md font-semibold text-on-primary">
                {item.label}
              </span>
              <span className="font-body text-body-sm text-on-surface-dark">
                {item.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}