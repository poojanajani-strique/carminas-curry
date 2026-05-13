import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

const bgMap: Record<string, string> = {
  cream: "bg-[var(--color-cream)] text-[var(--color-ink)]",
  paper: "bg-[var(--color-paper)] text-[var(--color-ink)]",
  lime: "bg-[var(--color-lime)] text-[var(--color-forest)]",
  grass: "bg-[var(--color-grass)] text-[var(--color-cream)]",
  forest: "bg-[var(--color-forest)] text-[var(--color-cream)]",
  pink: "bg-[var(--color-pink)] text-[var(--color-ink)]",
  saffron: "bg-[var(--color-saffron)] text-[var(--color-cream)]",
  yellow: "bg-[var(--color-yellow)] text-[var(--color-ink)]",
  sky: "bg-[var(--color-sky)] text-[var(--color-ink)]",
  "cream-deep": "bg-[var(--color-cream-deep)] text-[var(--color-ink)]",
};

export function Section({
  children,
  bg = "cream",
  className,
  style,
  id,
  py = "lg",
}: {
  children: ReactNode;
  bg?: keyof typeof bgMap;
  className?: string;
  style?: CSSProperties;
  id?: string;
  py?: "sm" | "md" | "lg" | "xl";
}) {
  const padY: Record<string, CSSProperties> = {
    sm: { paddingTop: 56, paddingBottom: 56 },
    md: { paddingTop: 96, paddingBottom: 96 },
    lg: { paddingTop: 128, paddingBottom: 128 },
    xl: { paddingTop: 160, paddingBottom: 160 },
  };

  return (
    <section
      id={id}
      className={cn("relative overflow-hidden", bgMap[bg], className)}
      style={{ ...padY[py], ...style }}
    >
      {children}
    </section>
  );
}
