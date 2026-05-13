import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Thank you · Carmina's Curry",
  description: "Got your message. We'll write back after the dinner rush.",
};

export default function ThankYouPage() {
  return (
    <section
      style={{
        background: "var(--color-yellow)",
        color: "var(--color-forest)",
        paddingTop: 200,
        paddingBottom: 200,
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container width="lg">
        <div className="text-center">
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--color-forest)",
              opacity: 0.7,
            }}
          >
            MESSAGE SENT
          </p>
          <h1
            className="font-display mt-4"
            style={{
              fontSize: "clamp(56px, 9vw, 120px)",
              lineHeight: 0.96,
              color: "var(--color-forest)",
            }}
          >
            Got it. Thanks.
          </h1>
          <p
            className="mt-6 mx-auto"
            style={{
              fontSize: 19,
              lineHeight: 1.55,
              color: "var(--color-forest)",
              opacity: 0.9,
              maxWidth: 540,
            }}
          >
            Marisa or Jude will read this in the evening. We&apos;ll write back the same night,
            unless it&apos;s a Sunday — then Monday morning. Sundays the shop is mad and we
            don&apos;t open the laptop.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/menu" variant="forest" showArrow>
              Look at the menu
            </Button>
            <Link
              href="/"
              className="btn-pill"
              style={{
                background: "transparent",
                color: "var(--color-forest)",
                border: "1.5px solid var(--color-forest)",
              }}
            >
              Back home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
