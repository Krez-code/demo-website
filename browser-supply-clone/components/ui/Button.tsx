import { cn } from "@/lib/utils";
import Link from "next/link";
import { type ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  external?: boolean;
  id?: string;
}

const variants = {
  primary:
    "bg-white text-black hover:bg-white/90 font-medium",
  secondary:
    "bg-surface-2 text-white border border-border hover:bg-surface-3 font-medium",
  outline:
    "bg-transparent text-white border border-white/20 hover:border-white/40 font-medium",
  ghost:
    "bg-transparent text-white hover:text-white/80 font-medium",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-sm rounded-xl",
  lg: "px-8 py-4 text-base rounded-xl",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className,
  external,
  id,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        id={id}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button id={id} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
