import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";

type Steps = {
  eyebrow: string;
  title: string;
  items: { number: string; title: string; body: string }[];
};

export function FranchiseSteps({ data }: { data: Steps }) {
  return (
    <section
      style={{
        background: "var(--color-yellow)",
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
                color: "var(--color-ink)",
              }}
            >
              {data.title}
            </h2>
          </div>
        </FadeIn>

        <ol
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-14"
          style={{ listStyle: "none", padding: 0 }}
        >
          {data.items.map((step, i) => (
            <li
              key={step.number}
              className="animate-fade-in-up"
              style={{
                background: "var(--color-cream)",
                color: "var(--color-ink)",
                borderRadius: 24,
                padding: 24,
                minHeight: 240,
                animationDelay: `${i * 0.08}s`,
                animationFillMode: "both",
                opacity: 0,
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: 48,
                  lineHeight: 1,
                  color: "var(--color-saffron)",
                  display: "inline-block",
                }}
              >
                {step.number}
              </span>
              <h3
                className="font-display mt-3"
                style={{ fontSize: 22, lineHeight: 1.1 }}
              >
                {step.title}
              </h3>
              <p
                className="mt-2"
                style={{
                  fontSize: 14,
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
    </section>
  );
}
