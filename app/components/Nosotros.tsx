"use client";

import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { FEATURES, IMAGES, IMG_BLUR } from "@/app/lib/data";

export function Nosotros() {
  return (
    <section id="nosotros">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "65vh",
        }}
        className="nosotros-grid"
      >
        <div
          style={{
            background: "var(--smoke)",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            minHeight: 420,
          }}
        >
          <Image
            src={IMAGES.historia}
            alt="Smashburger recién salida de la parrilla de Bruta"
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={IMG_BLUR}
            style={{ objectFit: "cover", opacity: 1 }}
          />
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(120deg, rgba(20,14,9,0.30) 0%, transparent 55%), radial-gradient(ellipse 60% 60% at 45% 50%, rgba(226,58,36,0.10) 0%, transparent 70%)",
            }}
          />

          <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {[
              { top: "22%", left: "18%", size: 4, opacity: 0.5 },
              { top: "35%", right: "14%", size: 3, opacity: 0.4 },
              { top: "60%", left: "25%", size: 2.5, opacity: 0.3 },
              { top: "70%", right: "22%", size: 3.5, opacity: 0.45 },
              { top: "15%", right: "28%", size: 2, opacity: 0.35 },
            ].map((dot, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: dot.size,
                  height: dot.size,
                  borderRadius: "50%",
                  background: "var(--brasa)",
                  opacity: dot.opacity,
                  top: dot.top,
                  left: (dot as { left?: string }).left,
                  right: (dot as { right?: string }).right,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            padding: "5rem 3.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
          className="nosotros-text"
        >
          <FadeIn delay={0.05}>
            <div className="eyebrow" style={{ marginBottom: "1.5rem" }}>
              <span className="eyebrow-line" />
              Nuestra historia
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
                lineHeight: 0.98,
                marginBottom: "1.4rem",
                color: "var(--ink)",
              }}
            >
              Carne fresca,<br />
              sin <span style={{ color: "var(--brasa)", fontStyle: "italic" }}>vueltas</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.22}>
            <p
              style={{
                fontSize: "0.93rem",
                lineHeight: 1.85,
                color: "var(--muted)",
                maxWidth: "38ch",
                marginBottom: "2.5rem",
              }}
            >
              Abrimos en 2019 con una parrilla, una idea fija y nada de
              atajos: bife picado fresco todos los días, pan de papa horneado
              en casa y la llama siempre prendida. Nada congelado, nada de
              salsas de pomo. Bruta de nombre y de sabor.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {FEATURES.map((feat) => (
                <li
                  key={feat}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.85rem",
                    fontSize: "0.85rem",
                    color: "var(--cream)",
                    opacity: 0.82,
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 18,
                      height: 1,
                      flexShrink: 0,
                      background: "var(--brasa)",
                    }}
                  />
                  {feat}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nosotros-grid { grid-template-columns: 1fr !important; }
          .nosotros-text { padding: 3rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
