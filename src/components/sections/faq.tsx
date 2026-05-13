"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

type Item = { q: string; a: string };

export function Faq({
  eyebrow,
  title,
  items,
  bg = "cream",
}: {
  eyebrow?: string;
  title: string;
  items: Item[];
  bg?: "cream" | "paper" | "yellow";
}) {
  const [open, setOpen] = useState<number | null>(0);

  const bgColor =
    bg === "yellow" ? "var(--color-yellow)" : bg === "paper" ? "var(--color-paper)" : "var(--color-cream)";

  return (
    <section
      style={{
        background: bgColor,
        paddingTop: 128,
        paddingBottom: 128,
        color: "var(--color-ink)",
      }}
    >
      <Container width="lg">
        <div className="text-center">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2
            className="font-display mt-4"
            style={{
              fontSize: "clamp(40px, 5.6vw, 72px)",
              lineHeight: 1.02,
            }}
          >
            {title}
          </h2>
        </div>

        <ul style={{ marginTop: 64 }}>
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li
                key={item.q}
                style={{
                  borderBottom: "1.5px solid var(--color-rule)",
                  borderTop: i === 0 ? "1.5px solid var(--color-rule)" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 text-left"
                  style={{ paddingTop: 24, paddingBottom: 24 }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: "clamp(22px, 2.5vw, 32px)",
                      lineHeight: 1.15,
                      color: "var(--color-ink)",
                    }}
                  >
                    {item.q}
                  </span>
                  <span
                    className="inline-flex items-center justify-center flex-shrink-0"
                    style={{
                      width: 44,
                      height: 44,
                      background: isOpen ? "var(--color-ink)" : "var(--color-saffron)",
                      color: "var(--color-cream)",
                      borderRadius: 999,
                      transition: "background 200ms",
                    }}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Plus size={20} />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p
                        style={{
                          fontSize: 17,
                          lineHeight: 1.6,
                          color: "var(--color-ink-soft)",
                          paddingBottom: 24,
                          maxWidth: 720,
                        }}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
