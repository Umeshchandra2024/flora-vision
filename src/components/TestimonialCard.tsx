import Image from "next/image";

export type TestimonialCardProps = {
  name: string;
  quote: string;
  avatarSrc: string;
  avatarAlt: string;
  rating?: number;
  variant?: "default" | "compact";
};

export function TestimonialCard({
  name,
  quote,
  avatarSrc,
  avatarAlt,
  rating = 5,
  variant = "default",
}: TestimonialCardProps) {
  const isCompact = variant === "compact";

  return (
    <figure
      className={`flex h-full flex-col rounded-3xl glass-panel shadow-card transition-transform duration-300 hover:-translate-y-1 hover:border-flora-gold/30 ${
        isCompact ? "gap-3 p-4" : "gap-4 p-6"
      }`}
    >
      <div className={`flex items-center ${isCompact ? "gap-2.5" : "gap-3"}`}>
        <Image
          src={avatarSrc}
          alt={avatarAlt}
          width={56}
          height={56}
          className={`rounded-full border border-white/15 object-cover ${
            isCompact ? "h-11 w-11" : "h-14 w-14"
          }`}
        />
        <div>
          <figcaption
            className={`font-display font-semibold text-white ${
              isCompact ? "text-base" : "text-lg"
            }`}
          >
            {name}
          </figcaption>
          <div
            className={`flex gap-0.5 text-flora-gold ${isCompact ? "mt-0.5" : "mt-1"}`}
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: rating }).map((_, i) => (
              <span key={i} aria-hidden className={isCompact ? "text-xs" : "text-sm"}>
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
      <blockquote
        className={`leading-relaxed text-white/75 ${
          isCompact ? "text-xs sm:text-sm" : "text-sm"
        }`}
      >
        “{quote}”
      </blockquote>
    </figure>
  );
}
