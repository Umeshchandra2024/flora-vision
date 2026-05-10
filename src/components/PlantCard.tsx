import Image from "next/image";
import { IconCart } from "./icons";
import { Button } from "./Button";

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
    <article className="group relative flex flex-col overflow-hidden rounded-3xl glass-panel pb-6 shadow-card transition-transform duration-300 hover:-translate-y-1 hover:border-flora-gold/40 hover:shadow-glow">
      <div className="relative isolate flex min-h-[240px] items-end justify-center overflow-hidden px-4 pt-8 sm:min-h-[280px]">
        <div
          className="pointer-events-none absolute bottom-10 left-1/2 z-0 h-[78%] w-[58%] -translate-x-1/2 rounded-[2rem] bg-gradient-to-b from-white/14 to-transparent opacity-70 blur-[1px] transition-opacity duration-300 group-hover:opacity-90"
          aria-hidden
        />
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={420}
          height={460}
          className="relative z-10 max-h-[260px] w-auto scale-105 object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110 sm:max-h-[300px]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-6 pt-2">
        <h3 className="font-display text-xl font-semibold text-white">{name}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-white/70">
          {description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="text-base font-semibold text-flora-gold">{priceLabel}</p>
          <Button
            variant="ghost"
            ariaLabel={`Add ${name} to cart`}
            className="h-11 w-11 rounded-2xl border border-white/20 p-0 hover:border-flora-gold/60 hover:text-flora-gold"
          >
            <IconCart className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
