import Image from "next/image";
import bladeSide from "@/assets/blade-side.jpg";
import bladeBoth from "@/assets/blade-both.jpg";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import RangeRuler from "@/components/RangeRuler";
import Ridge from "@/components/Ridge";
import { sectors } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pt-[clamp(2rem,5vw,4.5rem)]">
        <h1 className="display display-xl">Ride the power of the Himalayas</h1>

        <div className="mt-8 grid items-end gap-x-10 gap-y-6 lg:grid-cols-12">
          <p className="lede text-slate lg:col-span-6">
            Yeti EV brings reliable electric two-wheelers and scalable fleet
            solutions to Nepal&apos;s fast-moving delivery, ride-hailing,
            courier, food, parcel and ecommerce ecosystem.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Link href="/yeti-blade" className="btn btn-primary">
              Explore Yeti Blade
            </Link>
            <Link href="/fleet" className="btn btn-outline">
              Partner with our fleet
            </Link>
          </div>
        </div>

        <div className="studio mt-[clamp(2rem,4vw,3.5rem)]">
          <Image
            src={bladeBoth}
            alt="Yeti Blade electric scooter in white with blue accents, front and side views"
            width={1672}
            height={941}
            priority
            sizes="(min-width: 1312px) 1216px, 94vw"
            className="h-auto w-full"
          />
        </div>

        <div className="mt-8">
          <RangeRuler />
        </div>
      </section>

      {/* What we are building */}
      <section className="wrap grid gap-x-10 gap-y-8 py-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-12">
        <h2 className="display display-lg lg:col-span-6">
          Building the backbone of last-mile mobility
        </h2>
        <div className="space-y-5 text-slate lg:col-span-5 lg:col-start-8 lg:pt-2">
          <p>
            Yeti Mobility is building a new electric mobility platform for Nepal
            and beyond. Under the Yeti EV brand, we provide modern two-wheeler
            electric vehicles designed for everyday riders, businesses and
            high-utilization fleet operations.
          </p>
          <p>
            Our first model, Yeti Blade, is built for performance, practicality
            and dependable urban movement. Alongside EV distribution, Yeti
            Mobility also operates as a fleet and logistics mobility partner.
          </p>
          <p className="text-lg font-semibold leading-snug text-ink">
            We are not just selling EVs. We are building the backbone for
            cleaner, smarter and more efficient last-mile mobility.
          </p>
        </div>
      </section>

      {/* The vehicle */}
      <section className="wrap grid items-center gap-x-10 gap-y-10 pb-[clamp(6rem,14vw,12rem)] lg:grid-cols-12">
        <div className="studio lg:col-span-6">
          <Image
            src={bladeSide}
            alt="Yeti Blade, side view"
            width={1157}
            height={941}
            sizes="(min-width: 1024px) 600px, 94vw"
            className="h-auto w-full"
          />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="display display-lg">Powerful EVs for everyday roads</h2>
          <p className="lede mt-6 text-slate">
            Modern electric two-wheelers built for city rides and daily
            operations, with local branding, support and fleet readiness.
          </p>
          <ul className="rule-list mt-8">
            {[
              ["Built for tough city conditions", "Traffic, weather and roads as they really are."],
              ["Significantly lower running costs", "Charge it instead of fuelling it."],
              ["Designed for high utilization", "Practical for riders and for businesses."],
            ].map(([title, text]) => (
              <li key={title} className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                <span className="font-semibold">{title}</span>
                <span className="text-slate">{text}</span>
              </li>
            ))}
          </ul>
          <Link href="/yeti-blade" className="btn btn-outline mt-4">
            Discover Yeti Blade
          </Link>
        </div>
      </section>

      {/* Fleet */}
      <section className="on-ink relative">
        <Ridge className="text-ink" />
        <div className="wrap py-[clamp(4rem,8vw,7rem)]">
          <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
            <h2 className="display display-lg lg:col-span-7">
              Fleet power for the last-mile economy
            </h2>
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
              <p className="lede text-snow/75">
                We provide fully managed electric fleets for companies that move
                fast.
              </p>
              <Link href="/fleet" className="btn btn-primary mt-6">
                Explore fleet solutions
              </Link>
            </div>
          </div>

          <ul className="display mt-14 flex flex-wrap gap-x-[0.6em] gap-y-2 text-[clamp(1.625rem,3.6vw,3rem)] leading-none">
            {sectors.map((s, i) => (
              <li key={s} className={i % 2 ? "text-sky" : "text-snow"}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Roads we know */}
      <section className="bg-ice">
        <div className="wrap grid gap-x-10 gap-y-8 py-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-12">
          <h2 className="display display-lg lg:col-span-6">
            Built for the roads we know
          </h2>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-2">
            <p className="lede text-slate">
              Nepal needs mobility solutions that are not copied blindly from
              other markets. Our roads, riders, traffic, weather and business
              needs are different.
            </p>
            <p className="mt-8 border-l-4 border-marigold pl-5 text-lg font-semibold leading-snug">
              Our promise: reliable EVs. Practical fleet solutions. Cleaner
              movement. Stronger businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="wrap pt-[clamp(4.5rem,10vw,9rem)]">
        <h2 className="display display-xl text-blue">
          Cleaner roads.
          <br />
          Smarter movement.
          <br />
          Better economics.
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <p className="lede text-slate">
            Every electric ride creates a quieter, cleaner and more efficient
            city.
          </p>
          <Link href="/sustainability" className="btn btn-outline">
            Read our vision
          </Link>
        </div>
      </section>

      <CtaBand
        title="Ready to move electric?"
        text="Tell us whether you ride, run a business or operate a fleet. We will take it from there."
        primary={{ href: "/contact", label: "Talk to our team" }}
      />
    </>
  );
}
