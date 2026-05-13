import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";

type Values = {
  title: string;
  items: { title: string; body: string; color: string }[];
};

const palette: Record<string, { bg: string; text: string }> = {
  saffron:      { bg: "var(--color-saffron)",    text: "var(--color-cream)" },
  yellow:       { bg: "var(--color-yellow)",     text: "var(--color-ink)" },
  forest:       { bg: "var(--color-forest)",     text: "var(--color-cream)" },
  "cream-deep": { bg: "var(--color-cream-deep)", text: "var(--color-ink)" },
};

export function AboutValues({ data }: { data: Values }) {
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
          <Eyebrow>HOW WE WORK</Eyebrow>
          <h2
            className="font-display mt-4"
            style={{
              fontSize: "clamp(40px, 5.6vw, 72px)",
              lineHeight: 1.02,
              maxWidth: 720,
            }}
          >
            {data.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
          {data.items.map((v, i) => {
            const c = palette[v.color] ?? palette.saffron;
            return (
              <article
                key={v.title}
                className="animate-fade-in-up"
                style={{
                  background: c.bg,
                  color: c.text,
                  borderRadius: 24,
                  padding: 36,
                  animationDelay: `${i * 0.08}s`,
                  animationFillMode: "both",
                  opacity: 0,
                }}
              >
                <span
                  className="inline-flex items-center justify-center font-display"
                  style={{
                    width: 48,
                    height: 48,
                    background: c.text,
                    color: c.bg,
                    borderRadius: 999,
                    fontSize: 22,
                  }}
                >
                  0{i + 1}
                </span>
                <h3
                  className="font-display mt-5"
                  style={{
                    fontSize: 32,
                    lineHeight: 1.05,
                    color: c.text,
                  }}
                >
                  {v.title}
                </h3>
                <p
                  className="mt-3"
                  style={{
                    fontSize: 16,
                    lineHeight: 1.55,
                    color: c.text,
                    opacity: 0.92,
                  }}
                >
                  {v.body}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
