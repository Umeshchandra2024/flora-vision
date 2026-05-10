import Image from "next/image";
import { Button } from "./Button";
import { IconCart } from "./icons";

export type TrendPlantCardProps = {
  title: string;
  description: string;
  priceLabel: string;
  imageSrc: string;
  imageAlt: string;
  imageSide?: "left" | "right";
};

export function TrendPlantCard({
  title,
  description,
  priceLabel,
  imageSrc,
  imageAlt,
  imageSide = "left",
}: TrendPlantCardProps) {
  const image = (
    <div className="relative flex min-h-[220px] flex-1 items-end justify-center sm:min-h-[260px]">
      <div
        className="pointer-events-none absolute inset-x-10 bottom-6 top-10 rounded-[2.5rem] bg-emerald-400/15 blur-xl"
        aria-hidden
      />
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={520}
        height={520}
        className="relative z-10 max-h-[240px] w-auto object-contain drop-shadow-2xl sm:max-h-[280px]"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );

  const copy = (
    <div className="flex flex-1 flex-col justify-center gap-4 p-6 sm:p-10">
      <div className="space-y-3">
        <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <p className="text-lg font-semibold text-flora-gold">{priceLabel}</p>
        <div className="flex items-center gap-3">
          <Button variant="gold" href="#top-selling">
            Explore
          </Button>
          <button
            type="button"
            aria-label={`Add ${title} to cart`}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 text-white transition hover:border-flora-gold/50 hover:text-flora-gold focus-visible:focus-ring"
          >
            <IconCart className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );

  const row =
    imageSide === "left" ? (
      <>
        <div className="flex flex-1 flex-col">{image}</div>
        {copy}
      </>
    ) : (
      <>
        <div className="order-2 flex flex-1 flex-col lg:order-1">{copy}</div>
        <div className="order-1 flex flex-1 flex-col lg:order-2">{image}</div>
      </>
    );

  return (
    <article className="overflow-hidden rounded-[2rem] glass-panel shadow-card transition duration-300 hover:border-flora-gold/35 hover:shadow-glow">
      <div className="flex flex-col lg:flex-row lg:items-stretch">{row}</div>
    </article>
  );
}
