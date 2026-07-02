import { RESTAURANT } from "@/app/lib/data";

function BurgerShapes() {
  return (
    <g fill="currentColor">
      <path d="M6.5 18 C 6.5 10, 12 6, 20 6 C 28 6, 33.5 10, 33.5 18 Z" />
      <rect x="6.8" y="19.4" width="26.4" height="3.4" rx="1.7" />
      <path d="M6.8 24.2 H 33.2 C 33.2 28.6, 28 31, 20 31 C 12 31, 6.8 28.6, 6.8 24.2 Z" />
    </g>
  );
}

export function Logo({
  size = 1,
  showTagline = false,
  emblem = false,
  color = "var(--brasa)",
}: {
  size?: number;
  showTagline?: boolean;
  emblem?: boolean;
  color?: string;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${0.6 * size}rem`,
        lineHeight: 1,
        color,
      }}
    >
      <LogoMark size={(emblem ? 40 : 34) * size} emblem={emblem} />
      <span style={{ display: "flex", flexDirection: "column", gap: "0.16rem" }}>
        <span
          style={{
            fontFamily: '"Bodoni Moda", serif',
            fontWeight: 900,
            fontSize: `${1.3 * size}rem`,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          {RESTAURANT.name}
        </span>
        {showTagline && (
          <span
            style={{
              fontFamily: '"Newsreader", serif',
              fontSize: `${0.5 * size}rem`,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "var(--cream-dim)",
            }}
          >
            Burgers · Est. {RESTAURANT.established}
          </span>
        )}
      </span>
    </span>
  );
}

export function LogoMark({
  size = 34,
  emblem = false,
}: {
  size?: number;
  emblem?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
      style={{ color: "inherit", display: "block" }}
    >
      {emblem ? (
        <>
          <rect x="3.5" y="3.5" width="33" height="33" rx="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <g transform="translate(20 20) scale(0.74) translate(-20 -20)">
            <BurgerShapes />
          </g>
        </>
      ) : (
        <BurgerShapes />
      )}
    </svg>
  );
}
