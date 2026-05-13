import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type HowItWorks = z.infer<typeof homeSchema>["howItWorks"];

export function HowItWorks({ data }: { data: HowItWorks }) {
  return (
    <Section bg="yellow" py="lg">
      <Container>
        <FadeIn>
          <div className="max-w-3xl">
            <Eyebrow className="!opacity-70" >{data.eyebrow}</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
                color: "var(--color-forest)",
              }}
            >
              {data.title}
            </h2>
          </div>
        </FadeIn>

        <ol
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ marginTop: 64 }}
        >
          {data.steps.map((step, i) => (
            <li
              key={step.number}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${i * 0.1}s`,
                animationFillMode: "both",
                opacity: 0,
                background: "var(--color-cream)",
                borderRadius: 24,
                padding: 28,
                minHeight: 240,
                color: "var(--color-ink)",
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: 56,
                  lineHeight: 1,
                  color: "var(--color-saffron)",
                  display: "inline-block",
                }}
              >
                {step.number}
              </span>
              <h3
                className="mt-4 font-display"
                style={{ fontSize: 26, lineHeight: 1.1 }}
              >
                {step.title}
              </h3>
              <p
                className="mt-3"
                style={{
                  fontSize: 15,
                  lineHeight: 1.55,
                  color: "var(--color-ink-soft)",
                }}
              >
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
