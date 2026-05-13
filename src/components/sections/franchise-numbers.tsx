import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";

type Numbers = {
  title: string;
  items: { stat: string; label: string }[];
};

export function FranchiseNumbers({ data }: { data: Numbers }) {
  return (
    <section
      style={{
        background: "var(--color-forest)",
        color: "var(--color-cream)",
        paddingTop: 112,
        paddingBottom: 112,
      }}
    >
      <Container>
        <FadeIn>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: 1.05,
              color: "var(--color-cream)",
              maxWidth: 720,
            }}
          >
            {data.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mt-16">
          {data.items.map((item, i) => (
            <div
              key={i}
              style={{
                borderTop: "2px solid var(--color-yellow)",
                paddingTop: 20,
              }}
            >
              <p
                className="font-display"
                style={{
                  fontSize: "clamp(40px, 5vw, 72px)",
                  lineHeight: 1,
                  color: "var(--color-yellow)",
                }}
              >
                {item.stat}
              </p>
              <p
                style={{
                  marginTop: 12,
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: "var(--color-cream)",
                  opacity: 0.86,
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
