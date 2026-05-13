import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";

type Team = {
  title: string;
  body: string;
  members: {
    name: string;
    role: string;
    bio: string;
    avatar: { src: string; alt: string };
    photoCaption?: string;
  }[];
};

const memberBgs = [
  "var(--color-saffron)",
  "var(--color-yellow)",
  "var(--color-cream-deep)",
  "var(--color-forest)",
];

export function AboutTeam({ data }: { data: Team }) {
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
          <div className="max-w-3xl">
            <Eyebrow>WHO COOKS</Eyebrow>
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
                maxWidth: 560,
              }}
            >
              {data.body}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {data.members.map((m, i) => (
            <article
              key={m.name}
              className="animate-fade-in-up"
              style={{
                background: "var(--color-cream)",
                borderRadius: 24,
                overflow: "hidden",
                animationDelay: `${i * 0.08}s`,
                animationFillMode: "both",
                opacity: 0,
              }}
            >
              <div
                className="relative"
                style={{
                  aspectRatio: "1 / 1",
                  background: memberBgs[i % memberBgs.length],
                }}
              >
                <Image
                  src={m.avatar.src}
                  alt={m.avatar.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 320px"
                  style={{ objectFit: "cover" }}
                />
                {m.photoCaption && (
                  <span
                    className="absolute font-secondary"
                    style={{
                      bottom: 12,
                      left: 12,
                      background: "rgba(255,242,230,0.92)",
                      color: "var(--color-ink-soft)",
                      padding: "6px 12px",
                      borderRadius: 100,
                      fontSize: 11,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      backdropFilter: "blur(2px)",
                    }}
                  >
                    {m.photoCaption}
                  </span>
                )}
              </div>
              <div style={{ padding: 24 }}>
                <h3 className="font-display" style={{ fontSize: 22, lineHeight: 1.1 }}>
                  {m.name}
                </h3>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "var(--color-saffron)",
                    textTransform: "uppercase",
                    marginTop: 8,
                  }}
                >
                  {m.role}
                </p>
                <p
                  className="mt-3"
                  style={{
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: "var(--color-ink-soft)",
                  }}
                >
                  {m.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
