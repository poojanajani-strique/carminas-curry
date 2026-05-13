import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import type { z } from "zod";
import type { globalSchema } from "@/content/_schema";

type Global = z.infer<typeof globalSchema>;

export function Footer({ data }: { data: Global }) {
  return (
    <footer
      style={{
        background: "var(--color-forest)",
        color: "var(--color-cream)",
        paddingTop: 96,
        paddingBottom: 56,
      }}
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div style={{ position: "relative", width: 240, height: 90 }}>
              <Image
                src="/logo/carminas-cream.png"
                alt="Carmina's Curry"
                fill
                sizes="240px"
                style={{ objectFit: "contain", objectPosition: "left center" }}
              />
            </div>
            <p
              className="mt-6 text-[18px] leading-relaxed"
              style={{ color: "var(--color-cream)", opacity: 0.85, maxWidth: 460 }}
            >
              {data.footer.about}
            </p>
            <address className="not-italic mt-8 text-[15px] leading-relaxed" style={{ opacity: 0.85 }}>
              {data.footer.address}
              <br />
              <a href={`tel:${data.footer.phone.replace(/\s/g, "")}`} className="underline-offset-4 hover:underline">
                {data.footer.phone}
              </a>{" "}
              ·{" "}
              <a href={data.footer.socials.find((s) => s.label === "WhatsApp")?.href} className="underline-offset-4 hover:underline">
                WhatsApp
              </a>
              <br />
              <a href={`mailto:${data.footer.email}`} className="underline-offset-4 hover:underline">
                {data.footer.email}
              </a>
            </address>
          </div>

          {data.footer.columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <h4
                className="text-[12px] font-bold tracking-[0.16em] uppercase mb-5"
                style={{ color: "var(--color-yellow)" }}
              >
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label + l.href}>
                    {l.href.startsWith("/") ? (
                      <Link
                        href={l.href}
                        className="text-[15px] hover:underline underline-offset-4"
                        style={{ color: "var(--color-cream)", opacity: 0.85 }}
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        className="text-[15px] hover:underline underline-offset-4"
                        style={{ color: "var(--color-cream)", opacity: 0.85 }}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1">
            <h4
              className="text-[12px] font-bold tracking-[0.16em] uppercase mb-5"
              style={{ color: "var(--color-yellow)" }}
            >
              Follow
            </h4>
            <ul className="flex flex-col gap-3">
              {data.footer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] hover:underline underline-offset-4"
                    style={{ color: "var(--color-cream)", opacity: 0.85 }}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-16 pt-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-[13px]"
          style={{
            borderTop: "1px solid rgba(255,242,230,0.16)",
            color: "var(--color-cream)",
            opacity: 0.7,
          }}
        >
          <p>{data.footer.legal}</p>
          <p>Cooked to perfection daily. Sold honestly.</p>
        </div>
      </Container>
    </footer>
  );
}
