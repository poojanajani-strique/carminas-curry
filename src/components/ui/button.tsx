import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "yellow" | "lime" | "saffron" | "forest";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--color-ink)] text-[var(--color-cream)] hover:bg-[var(--color-ink-soft)]",
  ghost: "bg-transparent text-[var(--color-ink)] border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)]",
  yellow: "bg-[var(--color-yellow)] text-[var(--color-ink)] hover:bg-[var(--color-saffron)] hover:text-[var(--color-cream)]",
  lime: "bg-[var(--color-lime)] text-[var(--color-forest)] hover:bg-[var(--color-grass)] hover:text-[var(--color-cream)]",
  saffron: "bg-[var(--color-saffron)] text-[var(--color-cream)] hover:bg-[var(--color-forest)]",
  forest: "bg-[var(--color-forest)] text-[var(--color-cream)] hover:bg-[var(--color-grass)] hover:text-[var(--color-forest)]",
};

export function Button({
  href,
  children,
  variant = "primary",
  showArrow = false,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  showArrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const classes = cn("btn-pill", variants[variant], className);
  const arrow = showArrow ? <ArrowRight size={18} strokeWidth={2.5} /> : null;
  const content = (
    <>
      {children}
      {arrow}
    </>
  );

  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
