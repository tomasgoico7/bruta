"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { InstagramIcon, WhatsAppIcon, MapPinIcon } from "./Icons";
import { Logo } from "./Logo";
import { CONTACT, RESTAURANT } from "@/app/lib/data";

const socials = [
  { Icon: InstagramIcon, label: "Instagram", value: "@bruta.burger" },
  { Icon: WhatsAppIcon,  label: "WhatsApp",  value: CONTACT.phone },
  { Icon: MapPinIcon,    label: "Cómo llegar", value: CONTACT.address },
];

export function Footer() {
  const [note, setNote] = useState<{ label: string; value: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function show(label: string, value: string) {
    setNote({ label, value });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(null), 3200);
  }

  return (
    <footer
      id="contacto"
      style={{ background: "var(--smoke)", borderTop: "1px solid var(--ash)", position: "relative" }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "2.5rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <div>
          <div style={{ marginBottom: "0.75rem" }}>
            <Logo size={0.82} emblem showTagline />
          </div>
          <p style={{ fontSize: "0.72rem", color: "var(--muted)", lineHeight: 1.7, maxWidth: "30ch" }}>
            {CONTACT.address}
          </p>
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "0.75rem", color: "var(--cream-dim)", lineHeight: 1.8 }}>
            {CONTACT.phone}
            <br />
            {CONTACT.email}
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          {socials.map(({ Icon, label, value }) => (
            <button
              key={label}
              type="button"
              aria-label={`${label} (demostración)`}
              title={`${label} — enlace de demostración`}
              onClick={() => show(label, value)}
              style={{
                width: 38,
                height: 38,
                background: "transparent",
                border: "1px solid var(--ash)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--muted)",
                cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--brasa)";
                e.currentTarget.style.color = "var(--brasa)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--ash)";
                e.currentTarget.style.color = "var(--muted)";
              }}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid var(--ash)",
          padding: "0.9rem 2rem",
          textAlign: "center",
          fontSize: "0.65rem",
          color: "var(--muted)",
          letterSpacing: "0.06em",
        }}
      >
        © {new Date().getFullYear()} {RESTAURANT.name} — Sitio de demostración · datos ficticios
      </div>

      <AnimatePresence>
        {note && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed",
              left: "50%",
              bottom: "1.5rem",
              transform: "translateX(-50%)",
              zIndex: 60,
              background: "var(--carbon)",
              border: "1px solid var(--ash)",
              borderLeft: "2px solid var(--brasa)",
              padding: "0.8rem 1.2rem",
              maxWidth: "calc(100vw - 2rem)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
            }}
          >
            <p
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--brasa)",
                marginBottom: "0.25rem",
              }}
            >
              {note.label} · enlace de demostración
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--cream)" }}>{note.value}</p>
            <p style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.2rem" }}>
              Bruta es ficticio: no lleva a ningún sitio real.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
