"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "./Button";
import { SectionTitle } from "./SectionTitle";

const slides = [
  {
    title: "We Have Small And Best O₂ Plants Collections",
    body:
      "These petite powerhouses elevate indoor air quietly—perfect for desks, bedside tables, and sunny reading nooks without overwhelming your layout.",
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1200&q=80",
    alt: "Healthy green leafy plant with detailed foliage",
  },
  {
    title: "Breathe Cleaner With Companion Greens",
    body:
      "Curated mixes of oxygen-friendly species help humidify stale rooms, soften noise visually, and create a restorative rhythm throughout your day.",
    image:
      "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=1200&q=80",
    alt: "Collection of assorted indoor plants near a window",
  },
  {
    title: "Layer Textures That Purify Naturally",
    body:
      "Pair broad leaves with sculptural stems to circulate air gently—each specimen is hardened for interiors so you spend less time fussing.",
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360de4cd?auto=format&fit=crop&w=1200&q=80",
    alt: "Bright green pothos cascading from a planter",
  },
] as const;

export function O2PlantsSection() {
  const [active, setActive] = useState(0);
  const total = slides.length;
  const current = slides[active];

  const go = (direction: -1 | 1) => {
    setActive((prev) => (prev + direction + total) % total);
  };

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="o2-heading">
      <SectionTitle>Our Best O2</SectionTitle>

      <div className="mx-auto mt-12 max-w-7xl rounded-[2.5rem] glass-panel shadow-card transition hover:border-white/25">
        <div className="grid gap-10 p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-black/20">
            <Image
              key={current.image}
              src={current.image}
              alt={current.alt}
              width={1100}
              height={920}
              className="aspect-[5/4] h-full w-full object-cover opacity-95 transition duration-500"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>

          <div className="space-y-6">
            <h3
              id="o2-heading"
              className="font-display text-3xl font-semibold leading-snug text-white sm:text-4xl"
            >
              {current.title}
            </h3>
            <p className="text-base leading-relaxed text-white/75">{current.body}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="gold" href="#top-selling">
                Explore
              </Button>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 text-white transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
                  aria-label="Previous O₂ highlight"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 text-white transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
                  aria-label="Next O₂ highlight"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="flex gap-2 pt-2" aria-label="Carousel pagination">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:focus-ring ${index === active ? "scale-125 bg-white" : "bg-white/35 hover:bg-white/60"}`}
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
