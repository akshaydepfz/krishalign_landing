import Link from "next/link";
import { KrishAlignLogo } from "@/components/KrishAlignLogo";
import { routes } from "@/lib/routes";

export function SiteFooterEcosystem() {
  return (
    <footer className="bg-surface-dark text-on-surface-dark border-t border-outline/30">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-outline/30">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <KrishAlignLogo size={28} />
              <span className="font-headline text-title-lg text-on-primary font-bold">
                KRISHALIGN
              </span>
            </div>
            <p className="font-headline text-title-md text-accent">
              From Soil Health to Human Health.
            </p>
            <p className="font-body text-body-sm text-on-surface-dark max-w-xs">
              KrishAlign Private Limited — Growing More. Nourishing Better.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Corporate
            </span>
            <Link
              href={routes.about}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              About Us
            </Link>
            <Link
              href={routes.founder}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Founder & CEO
            </Link>
            <Link
              href={routes.journey}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Our Journey
            </Link>
            <Link
              href={routes.globalVision}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Global Impact
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Ecosystem
            </span>
            <Link
              href={routes.farmingEcosystem}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Integrated Farming
            </Link>
            <Link
              href={routes.farmerSolutions}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Farmer Solutions
            </Link>
            <Link
              href={routes.products}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Agro Chem & Nutrition
            </Link>
            <Link
              href={routes.innovation}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Nano Krishi Labs
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Technology & Enquiries
            </span>
            <Link
              href={routes.digitalEcosystem}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              AI Drones & Digital
            </Link>
            <Link
              href={routes.founderConnect}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              Partner With Us
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-body-sm text-on-surface-dark">
          <span>© 2026 KrishAlign Private Limited. All rights reserved.</span>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}