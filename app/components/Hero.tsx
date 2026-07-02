"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { IMAGES, IMG_BLUR } from "@/app/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        padding: "7rem 2rem 3rem",
        background: "var(--carbon)",
      }}
    >
      <div aria-hidden className="hero-blob" />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1180,
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: "3rem",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        <div>
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
            style={{ marginBottom: "1.4rem" }}
          >
            <span className="eyebrow-line" />
            Hamburguesería smash · Barrio Las Brasas
          </motion.div>

          <motion.h1
            className="font-display"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            style={{
              fontSize: "clamp(2.7rem, 7.5vw, 6rem)",
              lineHeight: 0.92,
              color: "var(--ink)",
              marginBottom: "1.3rem",
            }}
          >
            Smash burgers
            <br />a la <span style={{ color: "var(--brasa)", fontStyle: "italic" }}>parrilla</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.6,
              color: "var(--cream-dim)",
              maxWidth: "42ch",
              marginBottom: "2.2rem",
            }}
          >
            Doble medallón de bife picado fresco, cheddar fundido y pan de papa.
            Smasheadas a fuego fuerte, como tienen que ser.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease }}
            style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}
          >
            <Link
              href="/menu"
              className="font-display"
              style={{
                background: "var(--brasa)",
                color: "var(--on-accent)",
                padding: "1rem 2.2rem",
                fontSize: "1.05rem",
                textDecoration: "none",
                borderRadius: 999,
                boxShadow: "0 10px 26px rgba(228,24,27,0.3)",
                transition: "transform 0.15s, background 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--brasa-hover)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--brasa)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Ver la carta
            </Link>
            <a
              href="#nosotros"
              style={{
                color: "var(--ink)",
                fontWeight: 700,
                fontSize: "0.9rem",
                textDecoration: "none",
                borderBottom: "2px solid var(--ink)",
                paddingBottom: 2,
              }}
            >
              Nuestra historia
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          style={{ position: "relative" }}
          className="hero-photo"
        >
          <div
            className="photo-frame"
            style={{
              position: "relative",
              aspectRatio: "4 / 5",
              borderRadius: 28,
              overflow: "hidden",
              border: "3px solid var(--ink)",
              boxShadow: "14px 14px 0 var(--ink)",
            }}
          >
            <Image
              src={IMAGES.hero}
              alt="Smashburger doble con cheddar fundido"
              fill
              priority
              sizes="(max-width: 880px) 88vw, 45vw"
              placeholder="blur"
              blurDataURL={IMG_BLUR}
              style={{ objectFit: "cover", objectPosition: "50% 58%" }}
            />
          </div>

          <Badge />
        </motion.div>
      </div>

      <style>{`
        .hero-blob {
          position: absolute;
          top: -12%;
          right: -8%;
          width: 46vw;
          height: 46vw;
          max-width: 620px;
          max-height: 620px;
          background: var(--yellow);
          border-radius: 46% 54% 58% 42% / 50% 44% 56% 50%;
          opacity: 0.4;
          filter: blur(2px);
        }
        .hero-badge {
          position: absolute;
          left: -26px;
          bottom: -26px;
          width: 122px;
          height: 122px;
          border-radius: 50%;
          background: var(--yellow);
          border: 3px solid var(--ink);
        }
        @media (max-width: 880px) {
          .hero { padding: 5.5rem 1.5rem 3rem !important; min-height: auto !important; }
          .hero-grid { grid-template-columns: 1fr !important; gap: 2.2rem !important; }
          .hero-photo { max-width: 420px; margin: 0 auto; width: 100%; }
          .photo-frame { aspect-ratio: 5 / 4 !important; box-shadow: 9px 9px 0 var(--ink) !important; }
          .hero-blob { width: 60vw; height: 60vw; top: -6%; right: -22%; opacity: 0.32; }
          .hero-badge { left: auto; right: 10px; bottom: -16px; width: 88px; height: 88px; }
        }
      `}</style>
    </section>
  );
}

function Badge() {
  return (
    <div className="hero-badge">
      <svg
        viewBox="0 0 100 100"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", animation: "spin-slow 16s linear infinite" }}
        aria-hidden
      >
        <defs>
          <path id="badge-ring" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" fill="none" />
        </defs>
        <text fill="var(--ink)" style={{ fontFamily: '"Bodoni Moda", serif', fontSize: 10.5, letterSpacing: 2.4 }}>
          <textPath href="#badge-ring" startOffset="0">
            BRUTA · SMASH · EST. 2019 · BRUTA · SMASH · EST. 2019 ·
          </textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 100 100"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        aria-hidden
      >
        <g fill="var(--ink)" transform="translate(50 51) scale(1.28) translate(-20 -18.5)">
          <path d="M6.5 18 C 6.5 10, 12 6, 20 6 C 28 6, 33.5 10, 33.5 18 Z" />
          <rect x="6.8" y="19.4" width="26.4" height="3.4" rx="1.7" />
          <path d="M6.8 24.2 H 33.2 C 33.2 28.6, 28 31, 20 31 C 12 31, 6.8 28.6, 6.8 24.2 Z" />
        </g>
      </svg>
    </div>
  );
}
