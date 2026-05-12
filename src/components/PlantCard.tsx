import Image from "next/image";
import { IconCart } from "./icons";

export type PlantCardProps = {
  name: string;
  description: string;
  priceLabel: string;
  imageSrc: string;
  imageAlt: string;
};

export function PlantCard({
  name,
  description,
  priceLabel,
  imageSrc,
  imageAlt,
}: PlantCardProps) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative isolate flex h-[300px] items-end justify-center overflow-hidden sm:h-[340px]">
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[72%] w-[64%] -translate-x-1/2 rounded-[2rem] bg-white/[0.07] backdrop-blur-md transition-all duration-300 group-hover:bg-white/[0.12]"
          aria-hidden
        />
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={520}
          height={560}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="relative z-10 h-full w-auto max-w-[80%] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-2"
        />
      </div>
      <div className="mt-5 flex flex-col gap-2 px-2">
        <h3 className="font-display text-lg font-semibold text-white">{name}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-white/65">
          {description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-base font-semibold text-white">{priceLabel}</p>
          <button
            type="button"
            aria-label={`Add ${name} to cart`}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 text-white transition hover:border-flora-accent hover:text-flora-accent focus-visible:focus-ring"
          >
            <IconCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
