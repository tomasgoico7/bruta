"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  { label: "Nosotros", id: "nosotros", href: "/#nosotros" },
  { label: "Menú",     id: "menu",     href: "/menu" },
  { label: "Contacto", id: "contacto", href: "/#contacto" },
];

const SECTIONS = ["nosotros", "menu", "contacto"];

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [spy, setSpy] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const active = onHome ? spy : pathname === "/menu" ? "menu" : null;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setSpy(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.4s ease, backdrop-filter 0.4s ease",
        background: scrolled || open ? "rgba(252,247,238,0.88)" : "transparent",
        backdropFilter: scrolled || open ? "blur(12px)" : "none",
        borderBottom: scrolled || open ? "1px solid var(--ash)" : "none",
      }}
    >
      <nav
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link href="/" style={{ textDecoration: "none" }} aria-label="Bruta — Inicio">
          <Logo size={0.78} />
        </Link>

        <ul style={{ display: "flex", gap: "2rem", listStyle: "none" }} className="nav-desktop">
          {links.map((l) => {
            const on = active === l.id;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  style={{
                    color: on ? "var(--cream)" : "var(--cream-dim)",
                    textDecoration: "none",
                    fontSize: "0.78rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    transition: "color 0.2s",
                    paddingBottom: "0.3rem",
                    borderBottom: `1px solid ${on ? "var(--brasa)" : "transparent"}`,
                  }}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/menu"
          className="nav-cta"
          style={{
            background: "var(--brasa)",
            border: "1px solid var(--brasa)",
            color: "var(--on-accent)",
            padding: "0.55rem 1.5rem",
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "none",
            borderRadius: 999,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--brasa-hover)";
            (e.currentTarget as HTMLElement).style.color = "var(--on-accent)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--brasa)";
            (e.currentTarget as HTMLElement).style.color = "var(--on-accent)";
          }}
        >
          Ver carta
        </Link>

        <button
          className="nav-burger"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            flexDirection: "column",
            gap: 5,
            padding: 4,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 22,
                height: 1.5,
                background: "var(--cream)",
                transition: "transform 0.25s, opacity 0.25s",
                transform:
                  open && i === 0
                    ? "translateY(6.5px) rotate(45deg)"
                    : open && i === 2
                    ? "translateY(-6.5px) rotate(-45deg)"
                    : "none",
                opacity: open && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {open && (
        <ul
          className="nav-mobile"
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            padding: "0.5rem 2rem 1.5rem",
            gap: "0.25rem",
          }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  color: active === l.id ? "var(--cream)" : "var(--cream-dim)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "0.7rem 0",
                  borderBottom: "1px solid var(--ash)",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop, .nav-cta { display: none !important; }
          .nav-burger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
