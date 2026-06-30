"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { MENU_ITEMS, IMG_BLUR } from "@/app/lib/data";

export function Menu() {
  return (
    <section id="menu" style={{ background: "var(--carbon)", padding: "5.5rem 2rem 6rem" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <FadeIn>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1.5rem",
              flexWrap: "wrap",
              marginBottom: "2.6rem",
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: "0.9rem" }}>
                <span className="eyebrow-line" />
                Las más pedidas
              </div>
              <h2
                className="font-display"
                style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", lineHeight: 0.95, color: "var(--ink)" }}
              >
                El ranking de la casa
              </h2>
            </div>
            <Link
              href="/menu"
              className="font-display"
              style={{
                color: "var(--ink)",
                fontSize: "0.95rem",
                textDecoration: "none",
                border: "2px solid var(--ink)",
                borderRadius: 999,
                padding: "0.7rem 1.6rem",
                whiteSpace: "nowrap",
              }}
            >
              Ver carta completa →
            </Link>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.6rem",
          }}
          className="menu-grid"
        >
          {MENU_ITEMS.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .menu-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .menu-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function MenuCard({
  item,
  index,
}: {
  item: (typeof MENU_ITEMS)[number];
  index: number;
}) {
  return (
    <FadeIn delay={index * 0.06}>
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
        style={{
          background: "var(--smoke)",
          border: "2px solid var(--ink)",
          borderRadius: 22,
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: "6px 6px 0 rgba(24,20,16,0.12)",
        }}
      >
        <div style={{ position: "relative", aspectRatio: "4 / 3" }}>
          <Image
            src={item.image}
            alt={item.name}
            fill
            loading="lazy"
            sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
            placeholder="blur"
            blurDataURL={IMG_BLUR}
            style={{ objectFit: "cover" }}
          />
          {item.featured && (
            <span
              className="font-display"
              style={{
                position: "absolute",
                top: "0.8rem",
                left: "0.8rem",
                background: "var(--brasa)",
                color: "var(--on-accent)",
                fontSize: "0.7rem",
                padding: "0.3rem 0.7rem",
                borderRadius: 999,
              }}
            >
              ★ La más pedida
            </span>
          )}
        </div>

        <div style={{ padding: "1.3rem 1.4rem 1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
          <span
            style={{
              alignSelf: "flex-start",
              fontSize: "0.6rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--brasa)",
              background: "rgba(228,24,27,0.09)",
              padding: "0.25rem 0.6rem",
              borderRadius: 999,
              marginBottom: "0.7rem",
            }}
          >
            {item.tag}
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: "0.8rem",
              marginBottom: "0.4rem",
            }}
          >
            <h3 className="font-display" style={{ fontSize: "1.35rem", lineHeight: 1, color: "var(--ink)" }}>
              {item.name}
            </h3>
            <span
              className="font-display"
              style={{ fontSize: "1.25rem", color: "var(--brasa)", whiteSpace: "nowrap" }}
            >
              {item.price}
            </span>
          </div>

          <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.55 }}>
            {item.description}
          </p>
        </div>
      </motion.article>
    </FadeIn>
  );
}
