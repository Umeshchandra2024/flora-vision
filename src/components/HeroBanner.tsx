import Image from "next/image";
import { Button } from "./Button";
import { TestimonialCard } from "./TestimonialCard";

const heroBackdrop =
  "https://images.unsplash.com/photo-1444392061186-9fc38f84f726?auto=format&fit=crop&w=2000&q=80";

export function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-28 lg:pt-32"
    >
      <Image
        src={heroBackdrop}
        alt=""
        fill
        priority
        aria-hidden
        sizes="100vw"
        className="-z-20 object-cover opacity-[0.18] mix-blend-luminosity"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-flora-bg/85 via-flora-bg/95 to-flora-bg"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-flora-accent/[0.08] blur-[140px]"
        aria-hidden
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:px-8 lg:pb-28">
        <div className="relative z-10 max-w-xl space-y-8">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.4em] text-flora-accent/80">
              Indoor Garden Studio
            </p>
            <h1
              id="hero-heading"
              className="font-display text-[2.6rem] font-semibold leading-[1.05] text-white sm:text-5xl lg:text-[3.85rem]"
            >
              Earth&rsquo;s Exhale
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              &lsquo;Earth&rsquo;s Exhale&rsquo; symbolizes the purity and vitality of the
              Earth&rsquo;s natural environment and its essential role in sustaining life.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Button variant="primary" href="#trending" className="px-8 py-3 text-sm">
              Buy Now
            </Button>
            <button
              type="button"
              className="group inline-flex items-center gap-3 text-sm font-medium text-white transition focus-visible:focus-ring"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/5 transition group-hover:border-flora-accent group-hover:text-flora-accent group-hover:bg-white/10">
                <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px]" aria-hidden>
                  <path d="M9 6.5v11l9-5.5-9-5.5Z" fill="currentColor" />
                </svg>
              </span>
              See Demo
            </button>
          </div>

          <div className="max-w-[320px] pt-4">
            <TestimonialCard
              variant="compact"
              name="Althea Hunt"
              quote="I can&rsquo;t express how thrilled I am with my new natural plants—every corner now feels alive."
              avatarSrc="/images/avatar-1.png"
              avatarAlt="Portrait of Althea Hunt"
            />
          </div>
        </div>

        <div className="relative z-10 flex min-h-[460px] items-center justify-center lg:min-h-[600px]">
          <div
            className="pointer-events-none absolute inset-x-8 bottom-10 top-10 -z-10 rounded-full bg-flora-accent/[0.12] blur-3xl"
            aria-hidden
          />
          <Image
            src="/images/hero-main-plant.png"
            alt="Topiary plant on a slender stem in a green ceramic pot"
            width={683}
            height={1024}
            priority
            sizes="(max-width: 1024px) 70vw, 40vw"
            className="relative z-10 mx-auto h-auto w-[68%] max-w-[420px] mix-blend-lighten drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)] sm:w-[60%] lg:w-full lg:max-w-[460px]"
          />

          <div className="absolute right-0 top-2 w-[min(86%,265px)] lg:right-2 lg:top-6 lg:w-[275px]">
            <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-3 backdrop-blur-md shadow-glow">
              <div className="relative overflow-hidden rounded-2xl bg-flora-bg/40">
                <Image
                  src="/images/aglaonema.png"
                  alt="Aglaonema plant in a speckled white pot"
                  width={500}
                  height={420}
                  className="h-40 w-full object-contain p-3 sm:h-44"
                />
              </div>
              <p className="mt-3 px-1 text-[10px] uppercase tracking-[0.25em] text-white/55">
                Indoor Plant
              </p>
              <div className="flex items-baseline justify-between gap-2 px-1">
                <p className="font-display text-base font-semibold text-white">
                  Aglaonema plant
                </p>
                <p className="text-sm font-semibold text-flora-accent">Rs. 300/-</p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <Button variant="primary" className="px-4 py-2 text-xs">
                  Buy Now
                </Button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous featured plant"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-flora-accent hover:text-flora-accent focus-visible:focus-ring"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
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
                    aria-label="Next featured plant"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-flora-accent hover:text-flora-accent focus-visible:focus-ring"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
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
              <div className="mt-3 flex justify-center gap-2" aria-hidden>
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
