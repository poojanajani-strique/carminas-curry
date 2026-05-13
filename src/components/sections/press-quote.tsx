import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";

export function PressQuote({ quote, source }: { quote: string; source: string }) {
  return (
    <section
      style={{
        background: "var(--color-cream-deep)",
        paddingTop: 112,
        paddingBottom: 112,
      }}
    >
      <Container width="lg">
        <FadeIn>
          <blockquote className="text-center">
            <p
              className="font-display"
              style={{
                fontSize: "clamp(32px, 5vw, 64px)",
                lineHeight: 1.1,
                color: "var(--color-ink)",
              }}
            >
              &ldquo;{quote}&rdquo;
            </p>
            <cite
              className="block mt-8"
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--color-ink-soft)",
                fontStyle: "normal",
              }}
            >
              {source}
            </cite>
          </blockquote>
        </FadeIn>
      </Container>
    </section>
  );
}
