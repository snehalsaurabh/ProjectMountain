"use client";

import { useState, type FormEvent } from "react";
import type { SiteSettings } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface ContactSectionProps {
  settings: SiteSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`Expedition Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <SectionShell id="contact" ariaLabelledBy="contact-heading">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:gap-24">
        <EditorialHeading
          id="contact-heading"
          eyebrow="Get in Touch"
          title="Plan Your Next Ascent"
          subtitle="Whether you're organizing an expedition, seeking a keynote speaker, or looking for mentorship — I'd like to hear from you."
        />

        <GlassPanel>
          {submitted ? (
            <p className="text-center text-lg text-summit-gold">
              Your email client should open shortly. Thank you for reaching out.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.2em] text-snow-muted">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-snow/10 bg-mountain-950/50 px-4 py-3 text-snow placeholder:text-snow-muted/50 focus:border-summit-gold/40 focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.2em] text-snow-muted">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-snow/10 bg-mountain-950/50 px-4 py-3 text-snow placeholder:text-snow-muted/50 focus:border-summit-gold/40 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.2em] text-snow-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-lg border border-snow/10 bg-mountain-950/50 px-4 py-3 text-snow placeholder:text-snow-muted/50 focus:border-summit-gold/40 focus:outline-none"
                  placeholder="Tell me about your expedition..."
                />
              </div>
              <button
                type="submit"
                className="w-full border border-summit-gold/60 bg-summit-gold/10 px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-summit-gold transition-all hover:border-summit-gold hover:bg-summit-gold/20"
              >
                Send Message
              </button>
            </form>
          )}
        </GlassPanel>
      </div>

      <div className="mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-center gap-8 border-t border-snow/5 pt-12">
        {settings.social.map((link) => (
          <a
            key={link.platform}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.2em] text-snow-muted transition-colors hover:text-summit-gold"
          >
            {link.label}
          </a>
        ))}
      </div>
    </SectionShell>
  );
}
