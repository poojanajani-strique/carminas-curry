"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { z } from "zod";
import type { contactSchema } from "@/content/_schema";

type Location = z.infer<typeof contactSchema>["locations"][number];

export function LocationsLocator({ locations }: { locations: Location[] }) {
  // Default-select the first OPEN location (or the first item if none open)
  const firstOpenIdx = locations.findIndex((l) => l.status === "open");
  const [activeIdx, setActiveIdx] = useState(firstOpenIdx >= 0 ? firstOpenIdx : 0);
  const [query, setQuery] = useState("");

  const filtered = locations
    .map((loc, idx) => ({ loc, idx }))
    .filter(({ loc }) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        (loc.country?.toLowerCase().includes(q) ?? false)
      );
    });

  const active = locations[activeIdx];
  const mapSrc = active.mapEmbedQuery
    ? `https://maps.google.com/maps?q=${active.mapEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`
    : `https://maps.google.com/maps?q=Goa+India&t=&z=8&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      style={{
        background: "var(--color-cream)",
        paddingTop: 32,
        paddingBottom: 96,
      }}
    >
      <Container>
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          style={{ minHeight: 640 }}
        >
          {/* LEFT: search + list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Search */}
            <div
              className="relative"
              style={{
                background: "var(--color-paper)",
                border: "1.5px solid var(--color-rule)",
                borderRadius: 100,
                padding: "14px 18px 14px 48px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Search
                size={18}
                style={{
                  position: "absolute",
                  left: 18,
                  color: "var(--color-mute)",
                }}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city or country"
                style={{
                  width: "100%",
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontSize: 15,
                  fontFamily: "var(--font-body)",
                  color: "var(--color-ink)",
                }}
              />
            </div>

            {/* Result count */}
            <p
              className="font-secondary"
              style={{
                fontSize: 12,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--color-ink-soft)",
                opacity: 0.85,
                marginTop: 4,
              }}
            >
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
              {query && ` for "${query}"`}
            </p>

            {/* List — flows with the page so Lenis smooth scroll works.
                Map column is sticky-positioned so it stays in view as you scroll. */}
            <div className="flex flex-col gap-3">
              {filtered.length === 0 && (
                <div
                  style={{
                    background: "var(--color-paper)",
                    border: "1px solid var(--color-rule)",
                    borderRadius: 24,
                    padding: 28,
                    color: "var(--color-ink-soft)",
                    fontSize: 14,
                  }}
                >
                  No matches. Try another city, or see the Franchise page if you'd
                  like to open one in your city.
                </div>
              )}
              {filtered.map(({ loc, idx }) => (
                <LocationCard
                  key={loc.name}
                  loc={loc}
                  active={idx === activeIdx}
                  onSelect={() => loc.status === "open" && setActiveIdx(idx)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: map (sticky on desktop so it stays visible while scrolling
              through the list of locations) */}
          <div className="lg:col-span-7">
            <div
              className="relative overflow-hidden lg:sticky"
              style={{
                top: 96,
                borderRadius: 24,
                background: "var(--color-cream-deep)",
                aspectRatio: "4 / 3",
                minHeight: 480,
                border: "1px solid var(--color-rule)",
              }}
            >
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of Carmina's Curry, ${active.name}`}
                style={{ border: 0, display: "block" }}
              />
              {/* Active-location overlay badge */}
              <div
                className="absolute font-secondary"
                style={{
                  top: 16,
                  left: 16,
                  background: "var(--color-cream)",
                  color: "var(--color-ink)",
                  padding: "8px 14px",
                  borderRadius: 100,
                  fontSize: 12,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                }}
              >
                {active.status === "open" ? "Open Now" : "Coming Soon"}
                <span style={{ opacity: 0.7, marginLeft: 6 }}>
                  · {active.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function LocationCard({
  loc,
  active,
  onSelect,
}: {
  loc: Location;
  active: boolean;
  onSelect: () => void;
}) {
  const isOpen = loc.status === "open";

  return (
    <article
      onClick={onSelect}
      style={{
        background: active ? "var(--color-paper)" : "var(--color-paper)",
        border: active
          ? "2px solid var(--color-saffron)"
          : "1px solid var(--color-rule)",
        borderRadius: 24,
        padding: 24,
        cursor: isOpen ? "pointer" : "default",
        transition: "border-color 200ms, transform 200ms",
        opacity: isOpen ? 1 : 0.85,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3
              className="font-display"
              style={{
                fontSize: 26,
                lineHeight: 1.1,
                color: "var(--color-ink)",
              }}
            >
              {loc.name}
            </h3>
          </div>
          {loc.country && (
            <p
              style={{
                fontSize: 13,
                color: "var(--color-ink-soft)",
                marginTop: 4,
              }}
            >
              {loc.country}
            </p>
          )}
        </div>

        <span
          className="font-secondary"
          style={{
            background: isOpen
              ? "var(--color-forest)"
              : "var(--color-cream-deep)",
            color: isOpen ? "var(--color-cream)" : "var(--color-ink-soft)",
            padding: "6px 12px",
            borderRadius: 100,
            fontSize: 10,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {isOpen ? "Open" : `Coming ${loc.eta ?? "soon"}`}
        </span>
      </div>

      {isOpen && (
        <>
          {(loc.address || loc.addressLine2) && (
            <div
              className="mt-4 flex items-start gap-2"
              style={{ color: "var(--color-ink-soft)", fontSize: 14, lineHeight: 1.5 }}
            >
              <MapPin
                size={16}
                style={{ marginTop: 3, flexShrink: 0, color: "var(--color-saffron)" }}
              />
              <span>
                {loc.address}
                {loc.address && loc.addressLine2 && <br />}
                {loc.addressLine2}
              </span>
            </div>
          )}

          {loc.phone && (
            <div
              className="mt-2 flex items-center gap-2"
              style={{ color: "var(--color-ink-soft)", fontSize: 14 }}
            >
              <Phone
                size={16}
                style={{ flexShrink: 0, color: "var(--color-saffron)" }}
              />
              <a
                href={`tel:${loc.phone.replace(/\s/g, "")}`}
                className="hover:underline underline-offset-4"
                onClick={(e) => e.stopPropagation()}
              >
                {loc.phone}
              </a>
            </div>
          )}

          {loc.hours && loc.hours.length > 0 && (
            <div
              className="mt-2 flex items-center gap-2"
              style={{ color: "var(--color-ink-soft)", fontSize: 14 }}
            >
              <Clock
                size={16}
                style={{ flexShrink: 0, color: "var(--color-saffron)" }}
              />
              <span>Every day, 10 AM to 10 PM</span>
            </div>
          )}

          {loc.directionsUrl && (
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={loc.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill"
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: "var(--color-saffron)",
                  color: "var(--color-cream)",
                  padding: "10px 18px",
                  fontSize: 12,
                }}
              >
                Get Directions <ArrowRight size={14} strokeWidth={2.5} />
              </a>
              <a
                href="https://wa.me/918788301957"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill"
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: "transparent",
                  color: "var(--color-ink)",
                  border: "1.5px solid var(--color-ink)",
                  padding: "10px 18px",
                  fontSize: 12,
                }}
              >
                WhatsApp
              </a>
            </div>
          )}
        </>
      )}

      {!isOpen && (
        <p
          className="mt-4"
          style={{
            fontSize: 14,
            color: "var(--color-ink-soft)",
            lineHeight: 1.5,
          }}
        >
          {(() => {
            const eta = loc.eta;
            if (!eta) return `Opening in the near future. `;
            if (/^\d/.test(eta)) return `Opening in ${eta}. `;
            return `Opening ${eta}. `;
          })()}
          If you'd like to bring Carmina's Curry to {loc.city} as a partner, see
          the Franchise page.
        </p>
      )}
    </article>
  );
}
