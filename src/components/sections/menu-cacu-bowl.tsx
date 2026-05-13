"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { menuSchema } from "@/content/_schema";

type CacuBowl = z.infer<typeof menuSchema>["cacuBowl"];

const colorMap: Record<string, { bg: string; text: string; mute: string }> = {
  saffron:      { bg: "var(--color-saffron)",    text: "var(--color-cream)", mute: "rgba(255,242,230,0.95)" },
  yellow:       { bg: "var(--color-yellow)",     text: "var(--color-ink)",   mute: "rgba(0,0,0,0.72)" },
  forest:       { bg: "var(--color-forest)",     text: "var(--color-cream)", mute: "rgba(255,242,230,0.92)" },
  "cream-deep": { bg: "var(--color-cream-deep)", text: "var(--color-ink)",   mute: "rgba(0,0,0,0.68)" },
};

/**
 * Each curry maps to a representative ingredient image. When a curry is
 * picked, the bowl preview shows that image. (Real plated-bowl photography
 * will replace these per-curry slots later.)
 */
const curryToImage: Record<string, string> = {
  Cafreal: "/images/dish-cafreal.jpg",
  Xacuti: "/images/dish-xacuti.jpg",
  Vindaloo: "/images/dish-balchao.jpg",
  Ambotik: "/images/dish-fish-curry.jpg",
  Chettinad: "/images/dish-sorpotel.jpg",
  Makhani: "/images/dish-caldine.jpg",
};
const defaultPreviewImage = "/images/hero-thali.jpg";

function Chilli({ active, size = 22 }: { active: boolean; size?: number }) {
  return (
    <span
      className="relative inline-block"
      style={{
        width: size,
        height: size,
        opacity: active ? 1 : 0.25,
        filter: active ? "none" : "grayscale(1)",
      }}
    >
      <Image
        src="/images/chilli-image.png"
        alt=""
        fill
        sizes="22px"
        style={{ objectFit: "contain" }}
        aria-hidden
      />
    </span>
  );
}

function SpiceMeter({ level }: { level: "mild" | "medium" | "hot" }) {
  const count = level === "mild" ? 1 : level === "medium" ? 2 : 3;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Spice: ${level}`}>
      {[0, 1, 2].map((i) => (
        <Chilli key={i} active={i < count} />
      ))}
    </span>
  );
}

export function MenuCacuBowl({ data }: { data: CacuBowl }) {
  // selected[heading] = chosen option name (or null)
  const [selected, setSelected] = useState<Record<string, string | null>>({
    CARB: null,
    CURRY: null,
    PROTEIN: null,
  });

  const allChosen = selected.CARB && selected.CURRY && selected.PROTEIN;

  const select = (heading: string, name: string) => {
    setSelected((prev) => ({ ...prev, [heading]: name }));
  };
  const reset = () =>
    setSelected({ CARB: null, CURRY: null, PROTEIN: null });

  const previewImage =
    (selected.CURRY && curryToImage[selected.CURRY]) || defaultPreviewImage;

  return (
    <section
      style={{
        background: "var(--color-paper)",
        paddingTop: 128,
        paddingBottom: 128,
      }}
    >
      <Container>
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto">
            <div
              className="inline-flex items-center justify-center gap-3"
              aria-label="CaCu Bowl"
            >
              <span
                className="relative inline-block"
                style={{ width: "clamp(56px, 7vw, 88px)", aspectRatio: "1 / 1" }}
              >
                <Image
                  src="/logo/7.png"
                  alt="CaCu"
                  fill
                  sizes="88px"
                  style={{ objectFit: "contain" }}
                  priority
                />
              </span>
              <span
                className="font-display"
                style={{
                  fontSize: "clamp(32px, 4.4vw, 56px)",
                  lineHeight: 1,
                  color: "var(--color-forest)",
                }}
              >
                Bowl
              </span>
            </div>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(36px, 5.2vw, 72px)",
                lineHeight: 0.98,
                color: "var(--color-saffron)",
                whiteSpace: "nowrap",
              }}
            >
              {data.title}
            </h2>
            <p
              className="mt-5 mx-auto"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
                maxWidth: 580,
              }}
            >
              {data.body}
            </p>
          </div>
        </FadeIn>

        {/* The 3-column build-your-own grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
          {data.columns.map((col, i) => {
            const c = colorMap[col.color];
            const chosen = selected[col.heading];
            return (
              <article
                key={col.heading}
                className="animate-fade-in-up"
                style={{
                  background: c.bg,
                  color: c.text,
                  borderRadius: 24,
                  padding: 32,
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: "both",
                  opacity: 0,
                }}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className="font-secondary"
                    style={{
                      fontSize: 14,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: c.text,
                    }}
                  >
                    {col.heading}
                  </h3>
                  {chosen && (
                    <span
                      className="font-secondary inline-flex items-center gap-1"
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: c.text,
                        opacity: 0.95,
                      }}
                    >
                      <Check size={12} strokeWidth={3} />
                      {chosen}
                    </span>
                  )}
                </div>

                <ul style={{ marginTop: 20, padding: 0, listStyle: "none" }}>
                  {col.options.map((opt) => {
                    const isSelected = chosen === opt.name;
                    return (
                      <li
                        key={opt.name}
                        style={{
                          borderTop: `1px solid ${
                            c.text === "var(--color-cream)"
                              ? "rgba(255,242,230,0.18)"
                              : "rgba(0,0,0,0.12)"
                          }`,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => select(col.heading, opt.name)}
                          aria-pressed={isSelected}
                          className="w-full text-left transition-opacity"
                          style={{
                            padding: "14px 0",
                            background: "transparent",
                            border: "none",
                            color: c.text,
                            cursor: "pointer",
                            opacity: !chosen || isSelected ? 1 : 0.55,
                          }}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex items-center gap-3">
                              {/* Selection radio */}
                              <span
                                aria-hidden
                                style={{
                                  width: 18,
                                  height: 18,
                                  borderRadius: 999,
                                  border: `2px solid ${c.text}`,
                                  background: isSelected ? c.text : "transparent",
                                  flexShrink: 0,
                                  position: "relative",
                                  transition: "background 200ms",
                                }}
                              >
                                {isSelected && (
                                  <Check
                                    size={12}
                                    strokeWidth={3}
                                    style={{
                                      position: "absolute",
                                      top: "50%",
                                      left: "50%",
                                      transform: "translate(-50%, -50%)",
                                      color: c.bg,
                                    }}
                                  />
                                )}
                              </span>
                              <span
                                className="font-display"
                                style={{ fontSize: 24, lineHeight: 1.1, color: c.text }}
                              >
                                {opt.name}
                              </span>
                            </span>
                            {!opt.veg && (
                              <span
                                aria-label="non-vegetarian"
                                title="Non-vegetarian"
                                style={{
                                  display: "inline-block",
                                  width: 0,
                                  height: 0,
                                  borderLeft: "6px solid transparent",
                                  borderRight: "6px solid transparent",
                                  borderBottom: "10px solid var(--color-saffron)",
                                }}
                              />
                            )}
                          </div>
                          {opt.note && (
                            <p
                              style={{
                                fontSize: 13,
                                color: c.mute,
                                marginTop: 4,
                                marginLeft: 30,
                                lineHeight: 1.5,
                              }}
                            >
                              {opt.note}
                            </p>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Live "Your Bowl" preview */}
        <div
          className="mt-12 mx-auto"
          style={{
            background: allChosen ? "var(--color-saffron)" : "var(--color-cream)",
            color: allChosen ? "var(--color-cream)" : "var(--color-ink)",
            borderRadius: 28,
            padding: 0,
            border: allChosen
              ? "none"
              : "2px dashed var(--color-saffron)",
            overflow: "hidden",
            transition: "background 320ms ease, color 320ms ease",
            maxWidth: 980,
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Image preview */}
            <div
              className="md:col-span-4 relative"
              style={{
                aspectRatio: "1 / 1",
                background: "var(--color-cream-deep)",
                opacity: allChosen ? 1 : 0.45,
                filter: allChosen ? "none" : "grayscale(0.5)",
                transition: "opacity 320ms, filter 320ms",
              }}
            >
              <Image
                src={previewImage}
                alt={
                  allChosen
                    ? `${selected.PROTEIN} ${selected.CURRY} bowl on ${selected.CARB}`
                    : "Bowl preview"
                }
                fill
                sizes="(max-width: 768px) 92vw, 320px"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Text + reset */}
            <div className="md:col-span-8" style={{ padding: 28 }}>
              <p
                className="font-secondary"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: allChosen
                    ? "rgba(255,242,230,0.82)"
                    : "var(--color-saffron)",
                  marginBottom: 12,
                }}
              >
                Your bowl
              </p>

              {!allChosen && (
                <h3
                  className="font-display"
                  style={{
                    fontSize: "clamp(28px, 3.6vw, 42px)",
                    lineHeight: 1.05,
                    color: "var(--color-ink)",
                  }}
                >
                  {missingPrompt(selected)}
                </h3>
              )}

              {allChosen && (
                <>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "clamp(22px, 2.6vw, 32px)",
                      lineHeight: 1.05,
                      color: "var(--color-cream)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {selected.PROTEIN}{" "}
                    <span style={{ opacity: 0.78 }}>·</span>{" "}
                    {selected.CURRY}{" "}
                    <span style={{ opacity: 0.78 }}>·</span>{" "}
                    {selected.CARB}
                  </h3>
                  <p
                    className="mt-4"
                    style={{
                      fontSize: 16,
                      lineHeight: 1.55,
                      color: "rgba(255,242,230,0.92)",
                    }}
                  >
                    Walk in and ask for {selected.PROTEIN} {selected.CURRY} on{" "}
                    {selected.CARB}. Plated in five minutes.
                  </p>
                </>
              )}

              {/* Reset button — only after at least one selection */}
              {(selected.CARB || selected.CURRY || selected.PROTEIN) && (
                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 inline-flex items-center gap-2 font-secondary"
                  style={{
                    background: allChosen
                      ? "rgba(255,242,230,0.16)"
                      : "transparent",
                    color: allChosen
                      ? "var(--color-cream)"
                      : "var(--color-ink-soft)",
                    border: allChosen
                      ? "1px solid rgba(255,242,230,0.4)"
                      : "1.5px solid var(--color-rule)",
                    padding: "8px 16px",
                    borderRadius: 100,
                    fontSize: 11,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  <RefreshCw size={12} strokeWidth={2.5} />
                  Start over
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Curry detail strip — flavor + spice for each curry */}
        <div className="mt-20">
          <div
            style={{
              borderTop: "1.5px solid var(--color-rule)",
            }}
          >
            {data.curryDetails.map((c) => (
              <div
                key={c.name}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                style={{
                  paddingTop: 20,
                  paddingBottom: 20,
                  borderBottom: "1.5px solid var(--color-rule)",
                }}
              >
                <h4
                  className="font-display sm:col-span-3"
                  style={{ fontSize: 26, lineHeight: 1.1 }}
                >
                  {c.name}
                </h4>
                <div className="sm:col-span-2">
                  <SpiceMeter level={c.spice} />
                </div>
                <p
                  className="sm:col-span-7"
                  style={{
                    fontSize: 16,
                    lineHeight: 1.55,
                    color: "var(--color-ink-soft)",
                  }}
                >
                  {c.flavor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function missingPrompt(selected: Record<string, string | null>): string {
  const order = ["CARB", "CURRY", "PROTEIN"] as const;
  const missing = order.filter((k) => !selected[k]);
  if (missing.length === 3) return "Pick a carb, a curry, a protein.";
  if (missing.length === 2)
    return `Pick a ${missing[0].toLowerCase()} and a ${missing[1].toLowerCase()}.`;
  return `Pick a ${missing[0].toLowerCase()}.`;
}
