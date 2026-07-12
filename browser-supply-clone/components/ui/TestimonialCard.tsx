"use client";

import { type Testimonial } from "@/types";
import { StarRating } from "./StarRating";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}


export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col gap-3.5 p-5 rounded-2xl border border-border",
        "w-[300px] sm:w-[320px] flex-shrink-0",
        "bg-surface",
        className
      )}
    >
      {/* Rating at top */}
      <StarRating rating={testimonial.rating} />

      {/* Quote text */}
      <p className="text-[14px] sm:text-[15px] leading-relaxed text-white flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-2.5 mt-1">
        <div className="relative w-7 h-7 rounded-full overflow-hidden flex-shrink-0 bg-white/10">
          {testimonial.avatar && (
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              className="object-cover"
              sizes="28px"
            />
          )}
        </div>
        <span className="text-sm text-text-muted font-medium">{testimonial.name}</span>
      </div>
    </article>
  );
}
