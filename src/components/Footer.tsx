"use client";

import { FormEvent, useState } from "react";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "Home", href: "#top" },
  { label: "Types of plants", href: "#trending" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#privacy" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-flora-surface/60 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            FloraVision curates resilient indoor plants with museum-grade presentation—so
            your spaces stay lush, breathable, and unmistakably yours.
          </p>
          <div className="flex gap-3 text-white">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
              aria-label="FloraVision on Facebook"
            >
              f
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
              aria-label="FloraVision on Twitter"
            >
              𝕏
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
              aria-label="FloraVision on LinkedIn"
            >
              in
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-white">Quick Link&apos;s</h3>
          <ul className="space-y-3 text-sm text-white/70">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition hover:text-white focus-visible:focus-ring rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4" id="privacy">
          <h3 className="font-display text-lg font-semibold text-white">
            For Every Update<span className="text-flora-gold">.</span>
          </h3>
          <p className="text-sm text-white/65">
            Join the FloraVision journal—restocks, care rituals, and studio drops.
          </p>
          <form
            onSubmit={onSubmit}
            className="relative flex items-center rounded-full border border-white/15 bg-flora-bg/60 p-1 pl-4 shadow-inner"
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
              placeholder="you@example.com"
              className="w-full flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button
              type="submit"
              className="rounded-full bg-flora-gold px-5 py-2 text-xs font-semibold uppercase tracking-wide text-flora-bg transition hover:bg-flora-goldMuted focus-visible:focus-ring"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-right text-xs text-white/50">
        FloraVision © all right reserve
      </div>
    </footer>
  );
}
