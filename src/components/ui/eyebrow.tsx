import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      className={cn("font-secondary text-[12px] sm:text-[13px] tracking-[0.18em] uppercase opacity-85", className)}
      style={style}
    >
      {children}
    </p>
  );
}
