type LogoProps = { className?: string };

export function Logo({ className = "" }: LogoProps) {
  return (
    <a href="#top" className={`flex items-center gap-2 ${className}`}>
      <span
        className="inline-flex h-8 w-8 items-center justify-center rounded-full"
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <path
            d="M16 28C10 28 4 22 4 14c0-4 2-8 6-10 1 4 4 7 8 8-2 6-2 12-2 16Z"
            fill="#7BC56F"
          />
          <path
            d="M16 28c6 0 12-6 12-14 0-4-2-8-6-10-1 4-4 7-8 8 2 6 2 12 2 16Z"
            fill="#4FA060"
          />
        </svg>
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-white md:text-[1.35rem]">
        FloraVision<span className="text-white">.</span>
      </span>
    </a>
  );
}
