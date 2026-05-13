import { cn } from "@/lib/cn";
import type { CSSProperties, ReactNode } from "react";

export function Container({
  children,
  className,
  width = "xl",
  style,
}: {
  children: ReactNode;
  className?: string;
  width?: "md" | "lg" | "xl" | "2xl";
  style?: CSSProperties;
}) {
  const max =
    width === "md"
      ? 768
      : width === "lg"
      ? 1024
      : width === "xl"
      ? 1200
      : 1320;
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-7 md:px-10", className)}
      style={{ maxWidth: max, ...style }}
    >
      {children}
    </div>
  );
}
