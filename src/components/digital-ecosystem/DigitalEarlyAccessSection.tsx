import Link from "next/link";
import { routes } from "@/lib/routes";

export function DigitalEarlyAccessSection() {
  return (
    <section
      id="app-availability"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Rollout & Early Access
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            Seven Applications. One KrishAlign Ecosystem. More Possibilities.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Applications are rolling out in phases across India and international
            partner pilots. Register your interest for early access or
            institutional integration.
          </p>
          <Link
            href={routes.founderConnect}
            className="inline-flex w-fit font-label text-label-md text-primary underline-offset-2 hover:underline"
          >
            Digital & Enquiries
          </Link>
        </div>
        <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-md p-8">
      <h2 className="sr-only">Register interest for early access</h2>
      <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-label text-label-md text-primary mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block font-label text-label-md text-primary mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block font-label text-label-md text-primary mb-1">
            Interest
          </label>
          <select
            name="interest"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
            defaultValue="farmer-advisor"
          >
            <option value="farmer-advisor">Farmer & Advisor Apps</option>
            <option value="laboratory">Nano Krishi Laboratory</option>
            <option value="enterprise">Enterprise & Partner Integration</option>
            <option value="fresh-wellness">Fresh & Wellness</option>
          </select>
        </div>
        <div className="sm:col-span-2 pt-2">
          <button
            type="button"
            className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
          >
            Register Your Interest
          </button>
        </div>
      </form>
        </div>
      </div>
    </section>
  );
}