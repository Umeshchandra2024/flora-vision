"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { IconCart, IconMenu, IconSearch, IconUser } from "./icons";

type NavLink = { label: string; href: string; hasChevron?: boolean };

const links: NavLink[] = [
  { label: "Home", href: "#top" },
  { label: "Plants Type", href: "#trending", hasChevron: true },
  { label: "More", href: "#top-selling" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-flora-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:focus-ring rounded-md px-1 py-1"
            >
              {link.label}
              {link.hasChevron && (
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                  <path
                    d="M3 5l3 3 3-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-white sm:gap-4">
          <button
            type="button"
            aria-label="Search"
            className="rounded-full p-2 transition hover:bg-white/10 focus-visible:focus-ring"
          >
            <IconSearch className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Shopping cart"
            className="rounded-full p-2 transition hover:bg-white/10 focus-visible:focus-ring"
          >
            <IconCart className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="hidden rounded-full p-2 transition hover:bg-white/10 focus-visible:focus-ring sm:inline-flex"
          >
            <IconUser className="h-6 w-6" />
          </button>

          <button
            type="button"
            className="inline-flex rounded-full p-2 transition hover:bg-white/10 focus-visible:focus-ring md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
          >
            <IconMenu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-50 md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-black/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[min(100%,320px)] flex-col bg-flora-surface border-l border-white/10 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-white hover:bg-white/10 focus-visible:focus-ring"
              aria-label="Close navigation"
            >
              ×
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-4" aria-label="Mobile primary">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-white/90 transition hover:bg-white/5 focus-visible:focus-ring"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-center gap-4 border-t border-white/10 p-4 text-white">
            <button
              type="button"
              aria-label="Shopping cart"
              className="rounded-full p-3 hover:bg-white/10 focus-visible:focus-ring"
            >
              <IconCart className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Account"
              className="rounded-full p-3 hover:bg-white/10 focus-visible:focus-ring"
            >
              <IconUser className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
