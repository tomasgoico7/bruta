const ITEMS = [
  "Smash a la parrilla",
  "Doble cheddar",
  "Pan de papa horneado",
  "Cerveza bien fría",
  "Bife picado fresco",
  "Opciones veggie",
];

export function Marquee() {
  const block = (
    <div style={{ display: "flex", flexShrink: 0 }} aria-hidden>
      {ITEMS.map((t) => (
        <span
          key={t}
          className="font-display"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "1.4rem",
            paddingRight: "1.4rem",
            fontSize: "clamp(1.3rem, 2.6vw, 2rem)",
            color: "var(--carbon)",
            whiteSpace: "nowrap",
          }}
        >
          {t}
          <span style={{ color: "var(--brasa)" }}>★</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      style={{
        background: "var(--ink)",
        overflow: "hidden",
        padding: "0.9rem 0",
        borderTop: "3px solid var(--ink)",
        borderBottom: "3px solid var(--ink)",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "marquee 22s linear infinite",
        }}
      >
        {block}
        {block}
      </div>
    </div>
  );
}
