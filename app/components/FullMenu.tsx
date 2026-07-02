"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeIn } from "./FadeIn";
import { LogoMark } from "./Logo";
import { FULL_MENU, IMG_BLUR, type Dish, type MenuCategory } from "@/app/lib/data";

const STICKY_OFFSET = 132;

export function FullMenu() {
  const [active, setActive] = useState(FULL_MENU[0].id);
  const lockRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: `-${STICKY_OFFSET}px 0px -55% 0px`, threshold: 0 }
    );
    FULL_MENU.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  function goTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    lockRef.current = true;
    setActive(id);
    const y = el.getBoundingClientRect().top + window.scrollY - STICKY_OFFSET + 4;
    window.scrollTo({ top: y, behavior: "smooth" });
    window.setTimeout(() => (lockRef.current = false), 700);
  }

  return (
    <main style={{ paddingTop: "5rem" }}>
      <header style={{ maxWidth: 980, margin: "0 auto", padding: "3rem 2rem 1.5rem" }}>
        <FadeIn>
          <Link
            href="/"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--cream-dim)",
              textDecoration: "none",
            }}
          >
            ← Volver al inicio
          </Link>
          <div className="eyebrow" style={{ margin: "1.5rem 0 1rem" }}>
            <span className="eyebrow-line" />
            Carta completa
          </div>
          <h1
            style={{
              fontFamily: '"Bodoni Moda", serif',
              fontSize: "clamp(2.4rem, 6vw, 4rem)",
              fontWeight: 700,
              lineHeight: 1,
              color: "var(--cream)",
            }}
          >
            Nuestro <span style={{ color: "var(--brasa)", fontStyle: "italic" }}>menú</span>
          </h1>
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--muted)",
              lineHeight: 1.8,
              marginTop: "1rem",
              maxWidth: "48ch",
            }}
          >
            Hamburguesas a la parrilla, papas de verdad y birra bien fría. Los
            precios están expresados en pesos argentinos e incluyen impuestos.
          </p>
        </FadeIn>
      </header>

      <CategoryBar active={active} onSelect={goTo} />

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 2rem 6rem" }}>
        {FULL_MENU.map((cat) => (
          <CategorySection key={cat.id} category={cat} />
        ))}
      </div>
    </main>
  );
}

function CategoryBar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      style={{
        position: "sticky",
        top: 62,
        zIndex: 30,
        background: "rgba(252,247,238,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--ash)",
      }}
    >
      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "0.75rem 1rem",
          display: "flex",
          gap: "0.4rem",
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
        className="cat-bar"
      >
        {FULL_MENU.map((c) => {
          const on = active === c.id;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              style={{
                flexShrink: 0,
                background: on ? "var(--brasa)" : "transparent",
                color: on ? "var(--on-accent)" : "var(--cream-dim)",
                border: `1px solid ${on ? "var(--brasa)" : "var(--ash)"}`,
                padding: "0.45rem 1.1rem",
                fontFamily: '"Newsreader", serif',
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
                whiteSpace: "nowrap",
                borderRadius: 999,
                transition: "background 0.2s, color 0.2s, border-color 0.2s",
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <style>{`.cat-bar::-webkit-scrollbar { display: none; }`}</style>
    </div>
  );
}

function CategorySection({ category }: { category: MenuCategory }) {
  return (
    <section
      id={category.id}
      style={{ paddingTop: "3.5rem", scrollMarginTop: STICKY_OFFSET }}
    >
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", marginBottom: "0.4rem" }}>
          <span style={{ color: "var(--brasa)" }}>
            <LogoMark size={24} />
          </span>
          <h2
            style={{
              fontFamily: '"Bodoni Moda", serif',
              fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
              fontWeight: 700,
              color: "var(--cream)",
            }}
          >
            {category.label}
          </h2>
        </div>
        {category.blurb && (
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--muted)",
              marginBottom: "2rem",
              maxWidth: "52ch",
            }}
          >
            {category.blurb}
          </p>
        )}
      </FadeIn>

      {category.items && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {category.items.map((dish, i) => (
            <DishRow key={dish.name} dish={dish} index={i} />
          ))}
        </div>
      )}

      {category.subcategories && (
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {category.subcategories.map((sub) => (
            <div key={sub.id}>
              <h3
                style={{
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--brasa)",
                  marginBottom: "1rem",
                  paddingBottom: "0.5rem",
                  borderBottom: "1px solid var(--ash)",
                }}
              >
                {sub.label}
              </h3>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {sub.items.map((dish, i) => (
                  <DishRow key={dish.name} dish={dish} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function DishRow({ dish, index }: { dish: Dish; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "flex",
        gap: "1.2rem",
        alignItems: "flex-start",
        padding: "1.1rem 0",
        borderBottom: "1px solid var(--ash)",
      }}
    >
      {dish.image && (
        <div
          style={{
            position: "relative",
            width: 88,
            height: 88,
            flexShrink: 0,
            overflow: "hidden",
            borderRadius: 14,
            border: "1px solid var(--ash)",
            boxShadow: "0 6px 16px rgba(34,26,18,0.1)",
          }}
        >
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="84px"
            loading="lazy"
            placeholder="blur"
            blurDataURL={IMG_BLUR}
            style={{ objectFit: "cover" }}
          />
        </div>
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.75rem",
            flexWrap: "wrap",
            marginBottom: "0.3rem",
          }}
        >
          <h4
            style={{
              fontFamily: '"Bodoni Moda", serif',
              fontSize: "1.08rem",
              fontWeight: 700,
              color: "var(--cream)",
              display: "flex",
              alignItems: "center",
              gap: "0.55rem",
            }}
          >
            {dish.name}
            {dish.featured && (
              <span
                aria-label="Plato destacado"
                title="Plato destacado"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "var(--brasa)",
                  boxShadow: "0 0 6px rgba(228,24,27,0.8)",
                  display: "inline-block",
                }}
              />
            )}
          </h4>
          <span
            aria-hidden
            style={{
              flex: 1,
              minWidth: "1.5rem",
              height: 1,
              alignSelf: "center",
              borderBottom: "1px dotted var(--ash)",
            }}
          />
          <span
            style={{
              fontFamily: '"Bodoni Moda", serif',
              fontSize: "1.1rem",
              color: "var(--brasa)",
              whiteSpace: "nowrap",
            }}
          >
            {dish.price}
          </span>
        </div>

        <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.6, maxWidth: "60ch" }}>
          {dish.description}
        </p>

        {dish.coccion && (
          <span
            style={{
              display: "inline-block",
              marginTop: "0.5rem",
              fontSize: "0.62rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--cream-dim)",
              border: "1px solid var(--ash)",
              padding: "0.18rem 0.5rem",
            }}
          >
            {dish.coccion}
          </span>
        )}
      </div>
    </motion.div>
  );
}
