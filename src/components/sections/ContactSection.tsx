"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/lib/content/types";
import { SectionHero } from "@/components/ui/SectionHero";
import { SectionShell } from "@/components/ui/SectionShell";
import { CtaButton } from "@/components/ui/CtaButton";

interface ContactSectionProps {
  settings: SiteSettings;
}

const inputClass =
  "w-full rounded-none border border-border-light bg-transparent px-4 py-3 text-slate-charcoal placeholder:text-text-muted/60 focus:border-expedition-gold focus:outline-none";

export function ContactSection({ settings }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const bgImage = "/images/design/contact_page.png";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const subject = data.get("subject") as string;
    const message = data.get("message") as string;

    const mailSubject = encodeURIComponent(subject || `Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${settings.contactEmail}?subject=${mailSubject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <SectionHero imageSrc={bgImage} minHeight="min-h-[48vh]">
        <div className="w-full max-w-2xl pb-4 md:max-w-3xl md:pb-8">
          <p className="eyebrow mb-4 sm:mb-6">Contact</p>
          <h2 className="max-w-2xl font-display text-3xl text-slate-charcoal sm:text-4xl md:text-6xl lg:text-7xl">
            Let&apos;s create the next great journey.
          </h2>
          <p className="mt-4 max-w-xl text-base text-mountain-blue sm:mt-6 sm:text-lg">
            Whether you&apos;re planning an expedition, seeking a speaker, or
            exploring a collaboration — I&apos;d love to hear from you.
          </p>
          <div className="mt-6 sm:mt-8">
            <CtaButton href="#contact-form" variant="text">
              Get in touch
            </CtaButton>
          </div>
        </div>
      </SectionHero>

      <SectionShell id="contact" ariaLabelledBy="contact-heading">
        <div
          id="contact-form"
          className="mx-auto grid max-w-7xl gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <p className="eyebrow mb-3">Send a message</p>
            <h3
              id="contact-heading"
              className="mb-6 font-display text-2xl text-slate-charcoal sm:mb-8 sm:text-3xl"
            >
              How can I help?
            </h3>
            {submitted ? (
              <p className="text-lg text-expedition-gold">
                Your email client should open shortly. Thank you for reaching out.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.2em] text-text-muted">
                    Your Name
                  </label>
                  <input id="name" name="name" type="text" required className={inputClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.2em] text-text-muted">
                    Email Address
                  </label>
                  <input id="email" name="email" type="email" required className={inputClass} placeholder="you@example.com" />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-2 block text-xs uppercase tracking-[0.2em] text-text-muted">
                    Subject
                  </label>
                  <input id="subject" name="subject" type="text" className={inputClass} placeholder="Expedition inquiry" />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.2em] text-text-muted">
                    Your Message
                  </label>
                  <textarea id="message" name="message" required rows={5} className={`${inputClass} resize-none`} placeholder="Tell me about your project..." />
                </div>
                <label className="flex items-center gap-3 text-sm text-mountain-blue">
                  <input type="checkbox" name="newsletter" className="accent-expedition-gold" />
                  Send me stories from the mountains
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-expedition-gold px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-snow-white transition-colors hover:bg-expedition-gold-light sm:gap-3 sm:px-8 sm:py-4 sm:text-sm"
                >
                  Send Message
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>

          <div>
            <p className="eyebrow mb-3">Let&apos;s connect</p>
            <h3 className="mb-6 font-display text-2xl text-slate-charcoal sm:mb-8 sm:text-3xl">
              I&apos;m always open to meaningful conversations.
            </h3>
            <ul className="space-y-6 sm:space-y-8">
              <li>
                <p className="text-xs uppercase tracking-[0.2em] text-expedition-gold">Email</p>
                <a href={`mailto:${settings.contactEmail}`} className="mt-2 block text-mountain-blue hover:text-expedition-gold">
                  {settings.contactEmail}
                </a>
              </li>
              <li>
                <p className="text-xs uppercase tracking-[0.2em] text-expedition-gold">Based In</p>
                <p className="mt-2 text-mountain-blue">{settings.contactLocation}</p>
              </li>
              <li>
                <p className="text-xs uppercase tracking-[0.2em] text-expedition-gold">Available For</p>
                <p className="mt-2 text-mountain-blue">{settings.contactAvailability}</p>
              </li>
              <li>
                <p className="text-xs uppercase tracking-[0.2em] text-expedition-gold">Follow My Journey</p>
                <Link
                  href={settings.social[0]?.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-mountain-blue hover:text-expedition-gold"
                >
                  {settings.instagramHandle}
                </Link>
              </li>
              <li>
                <p className="text-xs uppercase tracking-[0.2em] text-expedition-gold">Media & Press</p>
                <a href={`mailto:${settings.pressEmail}`} className="mt-2 block text-mountain-blue hover:text-expedition-gold">
                  {settings.pressEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </SectionShell>

      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center section-padding">
          <p className="eyebrow mb-3">Stay in the loop</p>
          <h3 className="font-display text-2xl text-slate-charcoal sm:text-3xl md:text-4xl">
            Stories from the mountains, straight to your inbox.
          </h3>
          <p className="mt-4 text-sm text-mountain-blue sm:text-base">
            Expedition updates, field notes, and lessons from the ascent — delivered occasionally, never spam.
          </p>
          <form className="mt-6 flex sm:mt-8" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="min-w-0 flex-1 border border-border-light bg-transparent px-4 py-3 text-slate-charcoal focus:border-expedition-gold focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-expedition-gold px-5 text-snow-white transition-colors hover:bg-expedition-gold-light sm:px-6"
              aria-label="Subscribe"
            >
              →
            </button>
          </form>
        </div>
        <div className="relative min-h-[220px] sm:min-h-[300px] lg:min-h-[400px]">
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </>
  );
}
