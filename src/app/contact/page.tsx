import { contact } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LocationsLocator } from "@/components/sections/locations-locator";
import { ContactForm } from "@/components/sections/contact-form";
import { Faq } from "@/components/sections/faq";
import { AnimatedHeadline } from "@/components/motion/animated-headline";
import { FadeIn } from "@/components/motion/fade-in";

export const metadata = {
  title: contact.meta.title,
  description: contact.meta.description,
};

export default function ContactPage() {
  return (
    <>
      <section
        style={{
          background: "var(--color-cream)",
          paddingTop: 144,
          paddingBottom: 32,
        }}
      >
        <Container>
          <Eyebrow>{contact.hero.eyebrow}</Eyebrow>
          <div style={{ marginTop: 16 }}>
            <AnimatedHeadline
              text={contact.hero.title}
              className="font-display"
              style={{
                fontSize: "clamp(44px, 6.5vw, 88px)",
                lineHeight: 1.0,
                color: "var(--color-ink)",
              }}
            />
          </div>
          <FadeIn delay={0.4}>
            <p
              className="mt-6"
              style={{
                fontSize: "clamp(17px, 1.5vw, 21px)",
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
                maxWidth: 700,
              }}
            >
              {contact.hero.subtitle}
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* Locator: search + sticky list + map */}
      <LocationsLocator locations={contact.locations} />

      {/* Optional contact form for catering / partnerships / press */}
      <section
        id="form"
        style={{ background: "var(--color-cream-deep)", paddingTop: 96, paddingBottom: 96 }}
      >
        <Container width="lg">
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>SEND A MESSAGE</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: 1.02,
              }}
            >
              For partnerships, press, and large takeaway orders.
            </h2>
            <p
              className="mt-4"
              style={{
                fontSize: 17,
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
              }}
            >
              Marisa or Jude reads every message within five working days. For
              same-day questions, WhatsApp is faster.
            </p>
          </div>
          <div className="mt-12">
            <ContactForm />
          </div>
        </Container>
      </section>

      <Faq title={contact.faq.title} items={contact.faq.items} bg="yellow" />
    </>
  );
}
