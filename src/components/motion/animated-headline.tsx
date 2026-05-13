"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";

export function AnimatedHeadline({
  text,
  className,
  style,
  staggerDelay = 0.06,
  initialDelay = 0,
}: {
  text: string;
  className?: string;
  style?: CSSProperties;
  staggerDelay?: number;
  initialDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <h1 className={className} style={style}>
      {words.map((word, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
          <motion.span
            style={{ display: "inline-block", paddingRight: "0.25em" }}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
              delay: initialDelay + i * staggerDelay,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
