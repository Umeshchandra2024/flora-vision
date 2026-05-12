type SectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <div className={`flex justify-center px-4 ${className}`}>
      <div className="inline-flex items-center rounded-full border border-white/40 px-7 py-2 backdrop-blur-sm sm:px-9 sm:py-2.5">
        <h2 className="text-center font-display text-xl font-medium tracking-wide text-white sm:text-2xl md:text-[1.7rem]">
          {children}
        </h2>
      </div>
    </div>
  );
}
