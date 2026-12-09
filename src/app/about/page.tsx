import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Ridge from "@/components/Ridge";

export const metadata: Metadata = {
  title: "About Yeti Mobility",
  description:
    "Yeti Mobility Pvt. Ltd. is an electric mobility and logistics fleet company from Nepal, focused on two-wheeler EVs and last-mile transportation.",
};

export default function About() {
  return (
    <>
      <section className="wrap grid items-end gap-x-10 gap-y-8 pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-12">
        <h1 className="display display-xl lg:col-span-12">
          Power of the Himalayas
        </h1>
        <p className="lede text-slate lg:col-span-7">
          Yeti Mobility Pvt. Ltd. is an electric mobility and logistics fleet
          company focused on two-wheeler EVs and last-mile transportation.
        </p>
      </section>

      <section className="bg-ice">
        <div className="wrap grid gap-x-10 gap-y-10 py-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display display-lg">Our story</h2>
            <p className="lede mt-6 text-slate">
              Born from the spirit of the Himalayas, Yeti EV stands for
              strength, endurance and trust. We believe the future of mobility
              will be electric, efficient and deeply connected to the needs of
              local markets.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-semibold">
              The company operates through two connected verticals.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Link href="/yeti-blade" className="group rounded-2xl bg-snow p-6 transition-colors hover:bg-white">
                <h3 className="display display-md text-blue">Yeti EV</h3>
                <p className="mt-3 text-slate">
                  Our EV brand, starting with the Yeti Blade.
                </p>
                <span className="mt-4 inline-block font-semibold underline decoration-2 underline-offset-4 group-hover:text-blue">
                  See the Blade
                </span>
              </Link>
              <Link href="/fleet" className="group rounded-2xl bg-snow p-6 transition-colors hover:bg-white">
                <h3 className="display display-md text-blue">Fleet &amp; logistics</h3>
                <p className="mt-3 text-slate">
                  Managed electric fleets for last-mile mobility.
                </p>
                <span className="mt-4 inline-block font-semibold underline decoration-2 underline-offset-4 group-hover:text-blue">
                  See fleet solutions
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-ink relative mt-[clamp(4rem,9vw,8rem)]">
        <Ridge className="text-ink" />
        <div className="wrap grid gap-x-10 gap-y-14 py-[clamp(4rem,8vw,7rem)] lg:grid-cols-2">
          <div>
            <h2 className="display display-md text-sky">Our mission</h2>
            <p className="display display-lg mt-4 !text-[clamp(1.5rem,2.4vw,2.125rem)] !leading-[1.02]">
              To accelerate electric mobility by providing reliable two-wheeler
              EVs and scalable fleet solutions for individuals, riders and
              businesses.
            </p>
          </div>
          <div>
            <h2 className="display display-md text-sky">Our vision</h2>
            <p className="display display-lg mt-4 !text-[clamp(1.5rem,2.4vw,2.125rem)] !leading-[1.02]">
              To become a leading electric mobility and fleet platform powering
              the future of last-mile transportation in Nepal and the region.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's move together"
        primary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}
