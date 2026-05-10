type SectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <div className={`flex justify-center px-4 ${className}`}>
      <div className="inline-flex items-center gap-4 text-flora-gold">
        <span className="text-lg md:text-xl" aria-hidden>
          [
        </span>
        <h2 className="text-center font-display text-2xl font-semibold tracking-[0.02em] text-white md:text-3xl">
          {children}
        </h2>
        <span className="text-lg md:text-xl" aria-hidden>
          ]
        </span>
      </div>
    </div>
  );
}
