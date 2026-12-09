import Link from "next/link";
import { site } from "@/lib/site";

export default function CtaBand({
  title,
  text,
  primary,
}: {
  title: string;
  text?: string;
  primary: { href: string; label: string };
}) {
  return (
    <section className="wrap pb-[clamp(6rem,14vw,12rem)] pt-[clamp(4rem,8vw,7rem)]">
      <div className="flex flex-col gap-8 border-t-[3px] border-ink pt-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="display display-lg max-w-3xl">{title}</h2>
          {text && <p className="lede mt-5 text-slate">{text}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-primary">
            {primary.label}
          </Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
