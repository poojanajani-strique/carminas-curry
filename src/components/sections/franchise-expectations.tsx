import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";

type Expectations = {
  title: string;
  body: string;
  items: { title: string; body: string }[];
};

export function FranchiseExpectations({ data }: { data: Expectations }) {
  return (
    <section
      style={{
        background: "var(--color-cream-deep)",
        paddingTop: 128,
        paddingBottom: 128,
      }}
    >
      <Container>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <Eyebrow>NON-NEGOTIABLE</Eyebrow>
              <h2
                className="font-display mt-4"
                style={{
                  fontSize: "clamp(36px, 5vw, 64px)",
                  lineHeight: 1.05,
                }}
              >
                {data.title}
              </h2>
              <p
                className="mt-5"
                style={{
                  fontSize: 17,
                  lineHeight: 1.55,
                  color: "var(--color-ink-soft)",
                  maxWidth: 460,
                }}
              >
                {data.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul
                style={{
                  borderTop: "1.5px solid var(--color-rule)",
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                {data.items.map((item) => (
                  <li
                    key={item.title}
                    style={{
                      borderBottom: "1.5px solid var(--color-rule)",
                      padding: "24px 0",
                    }}
                  >
                    <h3
                      className="font-display"
                      style={{
                        fontSize: 26,
                        lineHeight: 1.15,
                        color: "var(--color-ink)",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-3"
                      style={{
                        fontSize: 16,
                        lineHeight: 1.55,
                        color: "var(--color-ink-soft)",
                      }}
                    >
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
