type LogoProps = { className?: string };

export function Logo({ className = "" }: LogoProps) {
  return (
    <a href="#top" className={`flex items-center gap-2 ${className}`}>
      <span
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/90 to-green-900/80 text-lg shadow-inner"
        aria-hidden
      >
        🌿
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
        FloraVision<span className="text-flora-gold">.</span>
      </span>
    </a>
  );
}
