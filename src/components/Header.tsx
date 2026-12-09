"use client";

import Image from "next/image";
import paw from "@/assets/paw.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-snow/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5"
          aria-label="Yeti EV home"
        >
          <Image src={paw} alt="" width={426} height={406} className="h-9 w-auto" priority />
          <span className="display text-[1.75rem] tracking-wide">Yeti EV</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-1 text-[0.9375rem] font-medium transition-colors hover:text-blue ${
                  active ? "border-blue text-blue" : "border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact#ev" className="btn btn-primary !min-h-11 !px-5 !py-2 max-sm:hidden">
            Book a Blade
          </Link>
          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M6 6l14 14M20 6L6 20" />
              ) : (
                <path d="M3 8h20M3 18h20" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-snow md:h-[calc(100dvh-4.5rem)] lg:hidden"
        >
          <div className="wrap flex flex-col py-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`display border-b border-ink/10 py-3.5 text-4xl ${
                  pathname === item.href ? "text-blue" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact#ev" onClick={() => setOpen(false)} className="btn btn-primary mt-8">
              Book a Blade
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
