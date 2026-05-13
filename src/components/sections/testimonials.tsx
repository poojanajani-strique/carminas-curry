import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type Testimonials = z.infer<typeof homeSchema>["testimonials"];

/**
 * Per-card visual: bg, body text color, numeral color (must contrast with bg),
 * and meta-label color. Saffron card uses cream for the numeral so it doesn't
 * disappear into the bg.
 */
const cardStyles = [
  {
    bg: "var(--color-saffron)",
    text: "var(--color-cream)",
    numeral: "var(--color-cream)",
    meta: "rgba(255,242,230,0.85)",
  },
  {
    bg: "var(--color-yellow)",
    text: "var(--color-ink)",
    numeral: "var(--color-saffron)",
    meta: "var(--color-ink-soft)",
  },
  {
    bg: "#c9c9a3",
    text: "var(--color-ink)",
    numeral: "var(--color-saffron)",
    meta: "var(--color-ink-soft)",
  },
];

/**
 * Renders the home page "Three things we promise" section.
 *
 * Note: the Zod schema field is still called `testimonials` for compatibility,
 * but the visual treatment intentionally avoids the testimonial pattern
 * (no circular avatar, no person attribution). It reads as a numbered
 * promises grid: large display numeral, short label, body statement.
 */
export function Testimonials({ data }: { data: Testimonials }) {
  return (
    <Section bg="cream" py="lg">
      <Container>
        <FadeIn>
          <div className="max-w-3xl">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
                color: "var(--color-ink)",
              }}
            >
              {data.title}
            </h2>
          </div>
        </FadeIn>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ marginTop: 64 }}
        >
          {data.items.map((rule, i) => {
            const s = cardStyles[i % cardStyles.length];
            return (
              <article
                key={i}
                className="animate-fade-in-up"
                style={{
                  background: s.bg,
                  color: s.text,
                  borderRadius: 24,
                  padding: 36,
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: "both",
                  opacity: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  minHeight: 320,
                }}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className="font-display"
                    style={{
                      fontSize: 84,
                      lineHeight: 0.9,
                      color: s.numeral,
                    }}
                  >
                    {rule.name}
                  </span>
                  <span
                    className="font-secondary"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: s.meta,
                    }}
                  >
                    {rule.role}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 17,
                    lineHeight: 1.55,
                    color: s.text,
                  }}
                >
                  {rule.quote}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
