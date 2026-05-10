import Image from "next/image";
import { Button } from "./Button";
import { TestimonialCard } from "./TestimonialCard";

const heroBg =
  "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=2000&q=80";
const heroPlant =
  "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80";
const featuredPlant =
  "https://images.unsplash.com/photo-1593691509543-55f6c5a8c3c5?auto=format&fit=crop&w=900&q=80";

export function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-28"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src={heroBg}
          alt=""
          fill
          priority
          className="object-cover opacity-40 saturate-125"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-flora-bg via-flora-bg/85 to-flora-bg" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-28">
        <div className="relative z-10 max-w-xl space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-flora-gold">
              FloraVision Studios
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[3.35rem]"
            >
              Earth’s Exhale
            </h1>
            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              ‘Earth’s Exhale’ symbolizes the purity and vitality of the Earth’s natural
              environment and its essential role in sustaining life.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="gold" href="#trending">
              Buy Now
            </Button>
            <button
              type="button"
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5 focus-visible:focus-ring"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 transition group-hover:border-flora-gold/60 group-hover:text-flora-gold">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                  <path d="M9 7v10l8-5-8-5Z" fill="currentColor" />
                </svg>
              </span>
              See Overview
            </button>
          </div>

          <div className="max-w-sm">
            <TestimonialCard
              variant="compact"
              name="Shelly Russel"
              quote="I can’t express how thrilled I am with my new natural plants—every corner now feels alive."
              avatarSrc="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
              avatarAlt="Portrait of Shelly Russel"
            />
          </div>
        </div>

        <div className="relative z-10 flex min-h-[420px] items-center justify-center lg:min-h-[520px]">
          <div className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden />
          <div className="relative w-full max-w-lg">
            <Image
              src={heroPlant}
              alt="Lush potted topiary plant"
              width={900}
              height={1100}
              priority
              className="mx-auto w-[88%] max-w-md drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)] sm:w-full"
            />

            <div className="absolute -right-2 top-4 w-[min(100%,240px)] sm:right-0 sm:top-8 sm:w-64">
              <div className="rounded-3xl glass-panel p-4 shadow-glow">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={featuredPlant}
                    alt="Aglaonema plant in ceramic pot"
                    width={400}
                    height={360}
                    className="h-40 w-full object-cover sm:h-44"
                  />
                </div>
                <p className="mt-3 text-xs uppercase tracking-wide text-white/60">
                  Indoor Plant
                </p>
                <p className="font-display text-lg font-semibold text-white">
                  Aglaonema plant
                </p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <Button variant="primary" className="px-4 py-2 text-xs sm:text-sm">
                    Buy Now
                  </Button>
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 text-white transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
                    aria-label="Next featured plant"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                      <path
                        d="M9 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="mt-4 flex justify-center gap-2" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-white" />
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
