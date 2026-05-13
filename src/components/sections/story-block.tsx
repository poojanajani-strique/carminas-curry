import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type Story = z.infer<typeof homeSchema>["story"];

export function StoryBlock({ data }: { data: Story }) {
  return (
    <Section bg="cream-deep" py="lg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeIn className="lg:col-span-6 order-2 lg:order-1">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: 1.05,
                color: "var(--color-ink)",
              }}
            >
              {data.title}
            </h2>
            <p
              className="mt-6"
              style={{
                fontSize: 19,
                lineHeight: 1.6,
                color: "var(--color-ink-soft)",
                maxWidth: 540,
              }}
            >
              {data.body}
            </p>

            <blockquote
              className="mt-8 font-display"
              style={{
                fontSize: 30,
                lineHeight: 1.2,
                color: "var(--color-saffron)",
                borderLeft: "4px solid var(--color-saffron)",
                paddingLeft: 20,
                maxWidth: 520,
              }}
            >
              &ldquo;{data.pullQuote}&rdquo;
            </blockquote>

            <div className="mt-10">
              <Button href={data.cta.href} variant="primary" showArrow>
                {data.cta.label}
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-6 order-1 lg:order-2">
            <div
              className="relative"
              style={{
                aspectRatio: "4 / 5",
                borderRadius: 24,
                overflow: "hidden",
                background: "var(--color-paper)",
                boxShadow: "0 30px 60px -28px rgba(18,58,20,0.18)",
              }}
            >
              <Image
                src={data.image.src}
                alt={data.image.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                style={{ objectFit: "cover" }}
              />

              <div
                className="absolute font-secondary"
                style={{
                  bottom: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "var(--color-cream)",
                  color: "var(--color-ink-soft)",
                  padding: "10px 22px",
                  borderRadius: 100,
                  fontSize: 14,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                Carmina, Panjim, circa 1984
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
