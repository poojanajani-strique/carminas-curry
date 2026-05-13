import { Phone, Map, Utensils } from "lucide-react";

export function StickyMobileBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 px-3 pb-3 pointer-events-none"
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      <div
        className="flex items-stretch gap-2 pointer-events-auto"
        style={{
          background: "var(--color-ink)",
          color: "var(--color-cream)",
          borderRadius: 100,
          padding: 6,
        }}
      >
        <a
          href="tel:+912220003000"
          aria-label="Call Carmina's Curry"
          className="flex-1 flex items-center justify-center gap-2 font-bold text-[14px]"
          style={{ background: "var(--color-saffron)", color: "var(--color-cream)", borderRadius: 100, padding: "12px 16px" }}
        >
          <Phone size={16} /> Call
        </a>
        <a
          href="/menu"
          aria-label="See menu"
          className="flex-1 flex items-center justify-center gap-2 font-bold text-[14px]"
          style={{ background: "var(--color-yellow)", color: "var(--color-ink)", borderRadius: 100, padding: "12px 16px" }}
        >
          <Utensils size={16} /> Menu
        </a>
        <a
          href="/contact"
          aria-label="Get directions"
          className="flex-1 flex items-center justify-center gap-2 font-bold text-[14px]"
          style={{ background: "var(--color-cream-deep)", color: "var(--color-forest)", borderRadius: 100, padding: "12px 16px" }}
        >
          <Map size={16} /> Visit
        </a>
      </div>
    </div>
  );
}
