import Link from "next/link";
import { careerValues } from "@/lib/careers";
import { routes } from "@/lib/routes";

export function CareersHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-surface-dark/90 to-primary" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg">
        <div className="max-w-3xl flex flex-col gap-6 mb-12">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Build Your Future With Purpose.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Grow Your Career. Help Grow a Better World.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Join a multidisciplinary team working towards the future of
            agriculture, food technology and human nutrition.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#dept-grid"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Career Opportunities
            </Link>
            <Link
              href={routes.founderConnect}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Join Our Talent Network
            </Link>
          </div>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {careerValues.map((value) => (
            <li
              key={value.eyebrow}
              className="bg-surface-dark/50 border border-on-primary/20 rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-accent">
                {value.eyebrow}
              </span>
              <p className="font-body text-body-sm text-on-surface-dark">
                {value.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}