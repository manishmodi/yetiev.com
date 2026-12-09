import Image from "next/image";
import paw from "@/assets/paw.png";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import Ridge from "./Ridge";

export default function Footer() {
  return (
    <footer className="on-ink relative mt-auto">
      <Ridge className="text-ink" />
      <div className="wrap grid gap-12 pb-10 pt-8 md:grid-cols-12 md:pt-12">
        <div className="md:col-span-6">
          <div className="flex items-center gap-3">
            <Image src={paw} alt="" width={426} height={406} className="h-11 w-auto" />
            <span className="display text-4xl tracking-wide">Yeti EV</span>
          </div>
          <p className="mt-5 max-w-md text-snow/70">
            An electric two-wheeler brand by {site.company}, offering EVs and fleet
            solutions for Nepal&apos;s growing mobility and logistics ecosystem.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="display display-sm text-sky">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-snow/80 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="display display-sm text-sky">Reach us</h2>
          <ul className="mt-4 space-y-2.5 text-snow/80">
            <li>{site.location}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-white hover:underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                Message us on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <p className="border-t border-snow/15 pt-6 text-sm text-snow/55 md:col-span-12">
          © 2026 {site.company} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
