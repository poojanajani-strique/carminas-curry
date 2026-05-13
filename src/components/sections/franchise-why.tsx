import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";

type Why = {
  eyebrow: string;
  title: string;
  body: string;
  cards: { title: string; body: string; color: string }[];
};

const palette: Record<string, { bg: string; text: string }> = {
  saffron:      { bg: "var(--color-saffron)",    text: "var(--color-cream)" },
  yellow:       { bg: "var(--color-yellow)",     text: "var(--color-ink)" },
  forest:       { bg: "var(--color-forest)",     text: "var(--color-cream)" },
  "cream-deep": { bg: "var(--color-cream-deep)", text: "var(--color-ink)" },
};

export function FranchiseWhy({ data }: { data: Why }) {
  return (
    <section
      style={{
        background: "var(--color-cream)",
        paddingTop: 128,
        paddingBottom: 128,
      }}
    >
      <Container>
        <FadeIn>
          <div className="max-w-3xl">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
              }}
            >
              {data.title}
            </h2>
            <p
              className="mt-5"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
                maxWidth: 600,
              }}
            >
              {data.body}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
          {data.cards.map((c, i) => {
            const p = palette[c.color] ?? palette.saffron;
            return (
              <article
                key={c.title}
                className="animate-fade-in-up"
                style={{
                  background: p.bg,
                  color: p.text,
                  borderRadius: 24,
                  padding: 36,
                  animationDelay: `${i * 0.08}s`,
                  animationFillMode: "both",
                  opacity: 0,
                  minHeight: 240,
                }}
              >
                <h3
                  className="font-display"
                  style={{ fontSize: 30, lineHeight: 1.05, color: p.text }}
                >
                  {c.title}
                </h3>
                <p
                  className="mt-4"
                  style={{
                    fontSize: 16,
                    lineHeight: 1.55,
                    color: p.text,
                    opacity: 0.92,
                  }}
                >
                  {c.body}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
