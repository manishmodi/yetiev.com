import type { Metadata } from "next";
import Image from "next/image";
import bladeFront from "@/assets/blade-front.jpg";
import bladeSide from "@/assets/blade-side.jpg";
import CtaBand from "@/components/CtaBand";
import RangeRuler from "@/components/RangeRuler";
import Ridge from "@/components/Ridge";

export const metadata: Metadata = {
  title: "Yeti Blade",
  description:
    "Yeti Blade is an electric two-wheeler with 180 km of range on a single charge, built for Nepal's city traffic, daily commuters and delivery fleets.",
};

const riders = [
  ["Daily commuters", "Freedom from rising fuel costs."],
  ["Businesses", "A cleaner and more cost-efficient way to move at scale."],
  ["Fleet operators", "A practical EV platform built for high usage."],
];

const features = [
  ["180 km long range", "Industry-leading 180 km range on a single charge. Go further, stop less."],
  ["Urban mobility", "An electric two-wheeler optimized for city traffic."],
  ["Dual purpose", "Suitable for personal and commercial use."],
  ["Cost efficient", "Designed for exceptionally low operating cost."],
  ["Fleet ready", "Ideal for delivery and fleet operations."],
  ["Expert backed", "Backed by Yeti Mobility's fleet experience."],
];

export default function YetiBlade() {
  return (
    <>
      <section className="wrap pt-[clamp(2rem,5vw,4.5rem)]">
        <p className="display display-md text-blue">Yeti Blade</p>
        <h1 className="display display-xl mt-2">Built to cut through the city</h1>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-6 lg:grid-cols-12">
          <div className="studio lg:col-span-8">
            <Image
              src={bladeSide}
              alt="Yeti Blade electric scooter, side view"
              width={1157}
              height={941}
              priority
              sizes="(min-width: 1024px) 800px, 94vw"
              className="h-auto w-full"
            />
          </div>
          <div className="studio relative min-h-[28rem] lg:col-span-4">
            <Image
              src={bladeFront}
              alt="Yeti Blade, front view"
              fill
              sizes="(min-width: 1024px) 400px, 94vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8">
          <RangeRuler />
        </div>
      </section>

      <section className="wrap grid gap-x-10 gap-y-8 py-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display display-lg">
            Made for the rider who moves with purpose
          </h2>
          <p className="lede mt-6 text-slate">
            Sharp in design, efficient in operation, and practical for both
            personal and commercial use, Yeti Blade represents the next step in
            Nepal&apos;s electric two-wheeler journey.
          </p>
        </div>
        <dl className="rule-list lg:col-span-5 lg:col-start-8">
          {riders.map(([who, what]) => (
            <div key={who}>
              <dt className="display display-sm text-blue">For {who}</dt>
              <dd className="mt-2 text-lg">{what}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-ink relative mt-[clamp(2rem,6vw,5rem)]">
        <Ridge className="text-ink" />
        <div className="wrap py-[clamp(4rem,8vw,7rem)]">
          <h2 className="display display-lg">What the Blade gives you</h2>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, text]) => (
              <li key={title} className="border-t-[1.5px] border-snow/20 pb-10 pt-5">
                <h3 className="display display-md text-sky">{title}</h3>
                <p className="mt-3 max-w-sm text-snow/75">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Ready to ride the Blade?"
        text="Register your interest and our team will contact you about availability."
        primary={{ href: "/contact#ev", label: "Book interest for Yeti Blade" }}
      />
    </>
  );
}
