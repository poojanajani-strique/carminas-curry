import { CookingPot, Leaf, Flame, Clock, IndianRupee, Utensils } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type WhatWeDo = z.infer<typeof homeSchema>["whatWeDo"];

const iconMap = {
  pot: CookingPot,
  leaf: Leaf,
  fire: Flame,
  clock: Clock,
  rupee: IndianRupee,
  spoon: Utensils,
} as const;

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  saffron:      { bg: "var(--color-saffron)",    text: "var(--color-cream)",  border: "var(--color-forest)" },
  yellow:       { bg: "var(--color-yellow)",     text: "var(--color-ink)",    border: "var(--color-forest)" },
  forest:       { bg: "var(--color-forest)",     text: "var(--color-cream)",  border: "var(--color-yellow)" },
  "cream-deep": { bg: "var(--color-cream-deep)", text: "var(--color-ink)",    border: "var(--color-forest)" },
};

export function WhatWeDo({ data }: { data: WhatWeDo }) {
  return (
    <Section bg="cream" py="lg" id="what-we-do">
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
            <p
              className="mt-5"
              style={{
                fontSize: "clamp(17px, 1.5vw, 20px)",
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
                maxWidth: 620,
              }}
            >
              {data.body}
            </p>
          </div>
        </FadeIn>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          style={{ marginTop: 64 }}
        >
          {data.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            const c = colorMap[card.color];
            return (
              <article
                key={card.title}
                className="animate-fade-in-up"
                style={{
                  background: c.bg,
                  color: c.text,
                  borderRadius: 24,
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  minHeight: 280,
                  animationDelay: `${i * 0.08}s`,
                  animationFillMode: "both",
                  opacity: 0,
                }}
              >
                <div
                  className="inline-flex items-center justify-center"
                  style={{
                    width: 56,
                    height: 56,
                    background: c.text,
                    color: c.bg,
                    borderRadius: 999,
                  }}
                >
                  <Icon size={26} strokeWidth={2} />
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: 28,
                    lineHeight: 1.05,
                    color: c.text,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.55,
                    color: c.text,
                    opacity: 0.92,
                  }}
                >
                  {card.body}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
