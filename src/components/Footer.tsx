"use client";

import { FormEvent, useState } from "react";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "Home", href: "#top" },
  { label: "Types of plants", href: "#trending" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#privacy" },
];

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white hover:bg-white/10 focus-visible:focus-ring"
    >
      {children}
    </a>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="border-t border-white/10 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            FloraVision curates resilient indoor plants with museum-grade
            presentation—so your spaces stay lush, breathable, and unmistakably yours.
          </p>
          <div className="flex gap-3 pt-1">
            <SocialIcon href="https://facebook.com" label="FloraVision on Facebook">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path
                  d="M13 22v-8h3l1-4h-4V7.5C13 6 13.5 5 15.5 5H17V1.5C16.5 1.4 15.4 1.3 14.5 1.3 11.7 1.3 10 3 10 6v4H7v4h3v8h3Z"
                  fill="currentColor"
                />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://twitter.com" label="FloraVision on Twitter">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path
                  d="M18.244 2H21l-6.5 7.4L22 22h-6l-4.7-6.2L5.9 22H3l7-8L2 2h6l4.3 5.7L18.244 2Zm-1.05 18h1.66L7 4H5.24l11.954 16Z"
                  fill="currentColor"
                />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://linkedin.com" label="FloraVision on LinkedIn">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path
                  d="M4.98 3.5c0 1.38-1.12 2.5-2.49 2.5C1.12 6 0 4.88 0 3.5S1.12 1 2.49 1 4.98 2.12 4.98 3.5ZM.5 8H5v14H.5V8Zm7 0h4.3v2h.06c.6-1.1 2.06-2.3 4.24-2.3 4.53 0 5.36 2.98 5.36 6.86V22h-4.5v-6.7c0-1.6-.03-3.66-2.23-3.66-2.23 0-2.57 1.74-2.57 3.55V22H7.5V8Z"
                  fill="currentColor"
                />
              </svg>
            </SocialIcon>
          </div>
        </div>

        <div className="space-y-4 md:pl-6">
          <h3 className="font-display text-lg font-semibold text-white">
            Quick Link&rsquo;s
          </h3>
          <ul className="space-y-3 text-sm text-white/65">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="rounded-sm transition hover:text-white focus-visible:focus-ring"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4" id="privacy">
          <h3 className="font-display text-lg font-semibold text-white">
            For Every Update.
          </h3>
          <p className="text-sm text-white/60">
            Join the FloraVision journal — restocks, care rituals, and studio drops.
          </p>
          <form
            onSubmit={onSubmit}
            className="relative flex items-center rounded-full border border-white/20 bg-white/[0.04] p-1 pl-5"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button
              type="submit"
              className="rounded-full bg-flora-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-flora-bg transition hover:bg-flora-accentMuted focus-visible:focus-ring"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-white/45 sm:text-right">
        FloraVision © all right reserve
      </div>
    </footer>
  );
}
