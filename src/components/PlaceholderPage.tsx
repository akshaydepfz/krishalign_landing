import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { routes } from "@/lib/routes";

type PlaceholderPageProps = {
  title: string;
  description?: string;
};

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 bg-surface">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Coming Soon
          </span>
          <h1 className="mt-3 font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 font-body text-body-lg text-on-surface-variant max-w-prose">
              {description}
            </p>
          ) : null}
          <Link
            href={routes.home}
            className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
          >
            Back to Homepage
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}