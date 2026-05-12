import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "white";

export type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  disabled?: boolean;
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-flora-accent text-flora-bg shadow-accent hover:bg-flora-accentMuted hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-white/80 text-white hover:bg-white/10 hover:border-white active:bg-white/15",
  ghost: "text-white hover:bg-white/10",
  white:
    "bg-white text-flora-bg shadow-card hover:bg-flora-mist hover:-translate-y-0.5 active:translate-y-0",
};

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
  type = "button",
  ariaLabel,
  disabled,
  onClick,
}: ButtonProps) {
  const styles = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={styles}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
