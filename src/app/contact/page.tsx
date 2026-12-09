import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Enquire about the Yeti Blade, a managed EV fleet or a business collaboration. Call or WhatsApp Yeti EV on +977 971-4511411.",
};

const reasons = [
  ["EV enquiries", "Interested in purchasing a Yeti Blade for personal use."],
  ["Fleet partnerships", "Need managed EV fleets for your delivery operations."],
  ["Business collaboration", "Dealership, distribution or other B2B enquiries."],
];

export default function Contact() {
  return (
    <section className="wrap grid gap-x-10 gap-y-12 pb-[clamp(6rem,14vw,12rem)] pt-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="display display-xl !text-[clamp(2.75rem,5.5vw,5rem)]">
          Let&apos;s move together
        </h1>
        <p className="lede mt-8 text-slate">
          Whether you are interested in Yeti Blade, need EVs for your business,
          or want to explore a fleet partnership, our team would love to hear
          from you.
        </p>

        <dl className="rule-list mt-10">
          {reasons.map(([title, text]) => (
            <div key={title} className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              <dt className="font-semibold">{title}</dt>
              <dd className="text-slate">{text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-t-[3px] border-ink pt-6">
          <p className="font-semibold">Call or WhatsApp</p>
          <a href={site.phoneHref} className="display mt-1 block text-[clamp(2rem,3.6vw,2.75rem)] hover:text-blue">
            {site.phoneDisplay}
          </a>
          <p className="mt-3 text-slate">
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-blue">
              {site.email}
            </a>
            <span className="mx-2" aria-hidden="true">/</span>
            {site.location}
          </p>
        </div>
      </div>

      <div className="lg:col-span-5 lg:col-start-8">
        <ContactForm />
      </div>
    </section>
  );
}
