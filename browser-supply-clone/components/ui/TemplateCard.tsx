"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { type Template } from "@/types";

interface TemplateCardProps {
  template: Template;
  className?: string;
}

export function TemplateCard({ template, className }: TemplateCardProps) {

  return (
    <Link
      href={template.href}
      id={`template-card-${template.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-surface-2 border border-border",
        "transition-all duration-300 hover:border-white/[0.18] hover:-translate-y-0.5",
        "hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden" style={{ paddingBottom: "66.67%" }}>
        {template.image.endsWith('.mp4') ? (
          <video
            src={template.image}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <Image
            src={template.image}
            alt={`${template.name} — ${template.category} Framer template`}
            fill
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* NEW badge */}
        {template.badge && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="inline-flex items-center rounded-md bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">
              {template.badge}
            </span>
          </div>
        )}
      </div>

      {/* Info bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-3">
        {/* Name */}
        <span className="text-[13px] font-medium text-white truncate">
          {template.name}
        </span>

        {/* Right: category + price */}
        <div className="flex items-center gap-2.5 shrink-0">
          {template.tags.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium uppercase tracking-wider text-text-dim"
            >
              {tag}
            </span>
          ))}
          <span className="text-[12px] text-text-muted font-medium">
            {template.price}
          </span>
        </div>
      </div>
    </Link>
  );
}
