"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const subjects = [
  { id: "ev", label: "EV enquiry" },
  { id: "fleet", label: "Fleet partnership" },
  { id: "business", label: "Business collaboration" },
  { id: "other", label: "Other" },
];

export default function ContactForm() {
  const [subject, setSubject] = useState("");
  const [opened, setOpened] = useState(false);

  // Links such as /contact#fleet preselect the subject.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (subjects.some((s) => s.id === id)) setSubject(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    const label = subjects.find((s) => s.id === data.get("subject"))?.label ?? "Enquiry";
    const name = `${data.get("firstName")} ${data.get("lastName")}`.trim();
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    return {
      label,
      body: `${label}\n\n${message}\n\n${name}${email ? `\n${email}` : ""}`,
    };
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { body } = compose(e.currentTarget);
    window.open(`${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    setOpened(true);
  }

  function sendEmail(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const { label, body } = compose(form);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `${label} via yetiev.com`,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-ice p-6 sm:p-8">
      <h2 className="display display-md">Send us a message</h2>
      <p className="mt-2 text-[0.9375rem] text-slate">
        Your message opens in WhatsApp, ready to send to our team.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">First name</span>
          <input name="firstName" required autoComplete="given-name" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Last name</span>
          <input name="lastName" required autoComplete="family-name" className="field" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold">Email address</span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold">What is this about?</span>
          <select
            name="subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="field"
          >
            <option value="" disabled>
              Select an option
            </option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold">Message</span>
          <textarea name="message" required rows={5} placeholder="How can we help you?" className="field resize-y" />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary">
          Send on WhatsApp
        </button>
        <button type="button" onClick={sendEmail} className="btn btn-outline">
          Send by email
        </button>
      </div>

      <p role="status" className="mt-4 min-h-6 text-[0.9375rem] text-slate">
        {opened &&
          `WhatsApp opened in a new tab. Press send there to finish. If nothing opened, call ${site.phoneDisplay}.`}
      </p>
    </form>
  );
}
