import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "outline" | "glass";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase",
        variant === "default" &&
          "px-3 py-1.5 rounded-full bg-white/10 text-white/70 border border-white/10",
        variant === "outline" &&
          "px-3 py-1.5 rounded-full border border-white/20 text-white/60",
        variant === "glass" &&
          "px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/60",
        className
      )}
    >
      {children}
    </span>
  );
}
