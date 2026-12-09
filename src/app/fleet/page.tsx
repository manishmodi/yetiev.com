import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Ridge from "@/components/Ridge";

export const metadata: Metadata = {
  title: "Fleet solutions",
  description:
    "Managed electric two-wheeler fleets for ride-hailing, food delivery, courier, ecommerce and quick-commerce companies in Nepal, without the complexity of vehicle ownership.",
};

const burdens = [
  "Operations",
  "Maintenance",
  "Rider coordination",
  "Uptime management",
  "Cost control",
  "Daily execution",
];

const advantages = [
  ["Reduce investment", "Reduce upfront vehicle investment."],
  ["Lower operating costs", "Significantly lower fuel and maintenance costs."],
  ["Improve availability", "Maximize fleet uptime and availability."],
  ["Scale faster", "Scale delivery capacity rapidly."],
  ["Cleaner mobility", "Support corporate sustainability goals."],
  ["Simplify management", "Remove the complexity of vehicle ownership."],
];

const useCases = [
  "Ride-hailing",
  "Food delivery",
  "Courier & parcel",
  "Ecommerce delivery",
  "Grocery & quick commerce",
];

export default function Fleet() {
  return (
    <>
      <section className="wrap grid items-end gap-x-10 gap-y-8 pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-12">
        <h1 className="display display-xl lg:col-span-12">
          Electric fleets for companies that move fast
        </h1>
        <p className="lede text-slate lg:col-span-6">
          From ride-hailing to ecommerce delivery, Yeti Mobility helps
          businesses access reliable two-wheeler fleets without the complexity
          of vehicle ownership.
        </p>
        <div className="lg:col-span-5 lg:col-start-8 lg:justify-self-end">
          <Link href="/contact#fleet" className="btn btn-primary">
            Partner with us
          </Link>
        </div>
      </section>

      <section className="bg-ice">
        <div className="wrap grid gap-x-10 gap-y-10 py-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display display-lg">
              Managing a fleet is not just about buying vehicles
            </h2>
            <p className="lede mt-6 text-slate">
              It takes all of this, every day. Yeti Mobility simplifies it.
            </p>
          </div>
          <ul className="display grid grid-cols-1 content-start gap-y-1 text-[clamp(1.5rem,2.4vw,2.125rem)] leading-none sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            {burdens.map((b) => (
              <li key={b} className="flex items-baseline gap-3 border-b-[1.5px] border-ink/15 py-3">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 translate-y-0.5 text-blue">
                  <path d="M3 12l5 5L19 5" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-[clamp(4.5rem,10vw,9rem)]">
        <h2 className="display display-lg">The Yeti fleet advantage</h2>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map(([title, text]) => (
            <li key={title} className="border-t-[1.5px] border-ink/15 pb-10 pt-5">
              <h3 className="display display-md text-blue">{title}</h3>
              <p className="mt-3 max-w-sm text-slate">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-ink relative mt-[clamp(2rem,6vw,5rem)]">
        <Ridge className="text-ink" />
        <div className="wrap py-[clamp(4rem,8vw,7rem)]">
          <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
            <h2 className="display display-lg lg:col-span-6">
              Built for high utilization
            </h2>
            <p className="lede text-snow/75 lg:col-span-5 lg:col-start-8 lg:pt-2">
              Our EVs and management platform are designed specifically for the
              grueling demands of commercial delivery and ride-hailing in Nepal.
            </p>
          </div>
          <ul className="display mt-14 flex flex-wrap gap-x-[0.6em] gap-y-2 text-[clamp(1.625rem,3.6vw,3rem)] leading-none">
            {useCases.map((s, i) => (
              <li key={s} className={i % 2 ? "text-sky" : "text-snow"}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Ready to scale your delivery operations?"
        text="Let's discuss how a managed Yeti fleet can lower your costs and improve reliability."
        primary={{ href: "/contact#fleet", label: "Talk to our fleet team" }}
      />
    </>
  );
}
