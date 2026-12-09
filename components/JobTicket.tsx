"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { RegMark, Slug } from "@/components/Print";
import { CONTACT, ENQUIRY_PICKS, whatsappLink } from "@/lib/data";

type Ticket = { name: string; phone: string; job: string; qty: string; when: string };
const EMPTY: Ticket = { name: "", phone: "", job: "", qty: "", when: "" };

// Strip control characters and cap length before anything leaves the page.
const clean = (s: string, max: number) => s.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max);

function buildMessage(t: Ticket) {
  return [
    "Hi Vishal Offset! New print enquiry:",
    `Name: ${clean(t.name, 80)}`,
    `Phone: ${clean(t.phone, 20)}`,
    `Job: ${clean(t.job, 300)}`,
    t.qty && `Quantity: ${clean(t.qty, 60)}`,
    t.when && `Needed by: ${clean(t.when, 60)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export default function JobTicket() {
  const [t, setT] = useState<Ticket>(EMPTY);
  const [sent, setSent] = useState(false);
  const set = (k: keyof Ticket) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setT((p) => ({ ...p, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(buildMessage(t)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Print enquiry")}&body=${encodeURIComponent(buildMessage(t))}`;

  const field =
    "w-full bg-transparent border-0 border-b-2 border-dashed border-ink/25 focus:border-magenta focus:outline-none py-2.5 text-lg placeholder:text-ink/30 transition-colors";

  return (
    <form
      onSubmit={onSubmit}
      className="relative bg-paper border-2 border-ink p-7 sm:p-10 shadow-[12px_12px_0_0_var(--color-ink)]"
    >
      <div className="flex items-start justify-between mb-8 pb-5 border-b-2 border-ink">
        <div>
          <Slug className="text-ink/50">Vishal Offset · Ajwa Road</Slug>
          <p className="font-display text-3xl font-extrabold tracking-tight mt-1">Job Ticket</p>
        </div>
        <RegMark className="w-8 h-8 text-ink/60" />
      </div>

      {sent ? (
        <div className="py-10 text-center">
          <p className="font-display text-3xl font-extrabold tracking-tight">Ticket sent to WhatsApp.</p>
          <p className="mt-3 text-ink/60">
            Hit send in WhatsApp and we&rsquo;ll get back to you with a price and next steps. No WhatsApp?{" "}
            <a href={mailto} className="underline decoration-magenta decoration-2 underline-offset-4">
              Email it instead
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => { setT(EMPTY); setSent(false); }}
            className="mt-8 font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-4"
          >
            New ticket
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <label className="block">
              <Slug className="text-ink/50">Name</Slug>
              <input required maxLength={80} autoComplete="name" value={t.name} onChange={set("name")} placeholder="Your name" className={field} />
            </label>
            <label className="block">
              <Slug className="text-ink/50">Phone</Slug>
              <input required type="tel" maxLength={20} autoComplete="tel" inputMode="tel" pattern="[0-9+()\- ]{7,20}" value={t.phone} onChange={set("phone")} placeholder="+91" className={field} />
            </label>
          </div>
          <label className="block">
            <Slug className="text-ink/50">What are we printing?</Slug>
            <textarea required maxLength={300} rows={2} value={t.job} onChange={set("job")} placeholder="e.g. 500 business cards, gold foil, matte finish" className={`${field} resize-none`} />
          </label>
          <div className="grid sm:grid-cols-2 gap-6">
            <label className="block">
              <Slug className="text-ink/50">Quantity</Slug>
              <input maxLength={60} value={t.qty} onChange={set("qty")} placeholder="e.g. 500" className={field} />
            </label>
            <label className="block">
              <Slug className="text-ink/50">Needed by</Slug>
              <input maxLength={60} value={t.when} onChange={set("when")} placeholder="e.g. 15 December" className={field} />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-1" aria-label="Quick picks">
            {ENQUIRY_PICKS.map((pick) => (
              <button
                key={pick}
                type="button"
                onClick={() => setT((p) => ({ ...p, job: p.job ? p.job : `${pick} — ` }))}
                className="px-3 py-1.5 rounded-full border border-ink/20 text-sm hover:bg-yellow hover:border-yellow transition-colors"
              >
                {pick}
              </button>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-ink/55">Opens WhatsApp with your ticket filled in.</p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-magenta text-paper font-semibold hover:bg-ink transition-colors"
            >
              Send ticket <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
