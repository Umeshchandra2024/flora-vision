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
    <div className="relative flex flex-1 items-center justify-center px-8 py-10">
      <div
        className="pointer-events-none absolute inset-y-6 inset-x-12 rounded-full bg-emerald-400/15 blur-2xl"
        aria-hidden
      />
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={520}
        height={520}
        className="relative z-10 h-auto w-full max-w-[300px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)] sm:max-w-[340px]"
        sizes="(max-width: 1024px) 90vw, 40vw"
      />
    </div>
  );

  const copy = (
    <div className="flex flex-1 flex-col justify-center gap-5 px-8 py-10 sm:px-12">
      <div className="space-y-3">
        <h3 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
          {title}
        </h3>
        <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
          {description}
        </p>
      </div>
      <p className="text-2xl font-semibold text-white">{priceLabel}</p>
      <div className="flex items-center gap-3 pt-1">
        <Button variant="primary" href="#top-selling" className="px-7 py-2.5">
          Explore
        </Button>
        <button
          type="button"
          aria-label={`Add ${title} to cart`}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/30 text-white transition hover:border-flora-accent hover:text-flora-accent focus-visible:focus-ring"
        >
          <IconCart className="h-5 w-5" />
        </button>
      </div>
    </div>
  );

  return (
    <article className="overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.04] shadow-card transition duration-300 hover:border-white/25 hover:shadow-glow">
      <div
        className={`flex flex-col lg:items-stretch ${imageSide === "left" ? "lg:flex-row" : "lg:flex-row-reverse"}`}
      >
        {image}
        {copy}
      </div>
    </article>
  );
}
