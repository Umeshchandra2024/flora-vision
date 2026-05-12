"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "./Button";
import { SectionTitle } from "./SectionTitle";

const slides = [
  {
    title: "We Have Small And Best O₂ Plants Collection’s",
    body:
      "These petite powerhouses elevate indoor air quietly — perfect for desks, bedside tables, and sunny reading nooks without overwhelming your layout. Each pick is hand-curated for resilience and beauty.",
    image: "/images/o2-feature-plant.png",
    alt: "Lush Aglaonema plant in a speckled white pot",
  },
  {
    title: "Breathe Cleaner With Companion Greens",
    body:
      "Curated mixes of oxygen-friendly species help humidify stale rooms, soften acoustic noise visually, and create a restorative rhythm throughout your day.",
    image: "/images/monstera.png",
    alt: "Monstera plant in a woven basket",
  },
  {
    title: "Layer Textures That Purify Naturally",
    body:
      "Pair broad leaves with sculptural stems to circulate air gently — each specimen is hardened for interiors so you spend less time fussing and more time enjoying.",
    image: "/images/fiddle-leaf.png",
    alt: "Fiddle leaf fig tree in a woven basket",
  },
];

export function O2PlantsSection() {
  const [active, setActive] = useState(0);
  const total = slides.length;
  const current = slides[active];

  const go = (direction: -1 | 1) => {
    setActive((prev) => (prev + direction + total) % total);
  };

  return (
    <section
      className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      aria-labelledby="o2-section-heading"
    >
      <SectionTitle>
        <span id="o2-section-heading">Our Best O2</span>
      </SectionTitle>

      <div className="mx-auto mt-12 max-w-7xl rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 shadow-card transition hover:border-white/20 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative flex items-center justify-center rounded-[2rem] bg-white/[0.03] p-8">
            <div
              className="pointer-events-none absolute inset-8 rounded-full bg-emerald-400/15 blur-3xl"
              aria-hidden
            />
            <Image
              key={current.image}
              src={current.image}
              alt={current.alt}
              width={900}
              height={900}
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="relative z-10 h-auto w-full max-w-[400px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-opacity duration-500"
            />
          </div>

          <div className="space-y-6 px-2 lg:pl-6">
            <h3 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {current.title}
            </h3>
            <p className="text-base leading-relaxed text-white/70">{current.body}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button variant="primary" href="#top-selling" className="px-8 py-3">
                Explore
              </Button>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-flora-accent hover:text-flora-accent focus-visible:focus-ring"
                  aria-label="Previous O₂ highlight"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                    <path
                      d="M15 6l-6 6 6 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-flora-accent hover:text-flora-accent focus-visible:focus-ring"
                  aria-label="Next O₂ highlight"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                    <path
                      d="M9 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex gap-2 pt-4" aria-label="Carousel pagination">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`h-2 rounded-full transition-all focus-visible:focus-ring ${
                    index === active ? "w-8 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
                  }`}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={index === active}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
