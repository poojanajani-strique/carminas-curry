export function MarqueeStrip({ items }: { items: string[] }) {
  // Duplicate items for seamless loop
  const loop = [...items, ...items];

  return (
    <section
      aria-label="Today on the stove"
      style={{
        background: "var(--color-forest)",
        color: "var(--color-cream)",
        paddingTop: 22,
        paddingBottom: 22,
        borderTop: "1px solid rgba(255,242,230,0.08)",
        borderBottom: "1px solid rgba(255,242,230,0.08)",
        overflow: "hidden",
      }}
    >
      <div className="animate-marquee whitespace-nowrap" style={{ width: "max-content" }}>
        {loop.map((item, i) => (
          <span
            key={i}
            className="font-display"
            style={{
              fontSize: 32,
              padding: "0 28px",
              color: "var(--color-cream)",
              opacity: 0.95,
              fontStyle: "italic",
            }}
          >
            {item}
            <span style={{ color: "var(--color-yellow)", padding: "0 18px", fontStyle: "normal" }}>•</span>
          </span>
        ))}
      </div>
    </section>
  );
}
