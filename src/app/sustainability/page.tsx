import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "Electric mobility reduces fuel dependency, lowers operating costs and makes Nepal's cities cleaner and quieter. Read how Yeti EV sees it.",
};

const points = [
  [
    "Reduce fuel dependency",
    "Yeti EV helps riders and businesses eliminate their reliance on expensive imported fossil fuels, keeping more money in the local economy.",
  ],
  [
    "Lower operating costs",
    "Electric two-wheelers offer a fraction of the running and maintenance costs compared to traditional ICE vehicles, drastically improving unit economics.",
  ],
  [
    "Cleaner cities",
    "Move toward cleaner transportation. Every electric ride creates a quieter, cleaner and more efficient city for everyone.",
  ],
];

export default function Sustainability() {
  return (
    <>
      <section className="wrap pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(2rem,5vw,4.5rem)]">
        <h1 className="display display-xl">
          Cleaner roads.
          <br />
          Smarter movement.
          <br />
          <span className="text-blue">Better economics.</span>
        </h1>
        <p className="lede mt-10 text-slate">
          Electric mobility is not only about reducing emissions. It is also
          about building a smarter transport economy.
        </p>
      </section>

      <section className="bg-ice">
        <div className="wrap py-[clamp(4rem,8vw,7rem)]">
          <ul>
            {points.map(([title, text]) => (
              <li
                key={title}
                className="grid gap-x-10 gap-y-4 border-t-[1.5px] border-ink/15 py-10 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-12"
              >
                <h2 className="display display-lg lg:col-span-6">{title}</h2>
                <p className="lede text-slate lg:col-span-5 lg:col-start-8 lg:pt-2">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Make your next kilometre electric"
        primary={{ href: "/contact", label: "Talk to our team" }}
      />
    </>
  );
}
