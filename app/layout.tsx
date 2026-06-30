import type { Metadata } from "next";
import "./globals.css";
import { IMAGES, RESTAURANT } from "./lib/data";

const title = `${RESTAURANT.name} — ${RESTAURANT.tagline} | ${RESTAURANT.neighborhood}`;
const description =
  "Hamburguesas a la parrilla con bife picado fresco, pan de papa horneado en casa y cerveza artesanal en Barrio Las Brasas. Mirá el menú completo.";

export const metadata: Metadata = {
  metadataBase: new URL("https://brutaburger.com.ar"),
  title,
  description,
  keywords: [
    "hamburguesas",
    "hamburguesería",
    "smashburger",
    "bruta burger",
    "restaurante barrio las brasas",
    "cerveza artesanal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_AR",
    url: "https://brutaburger.com.ar",
    siteName: RESTAURANT.name,
    images: [
      {
        url: IMAGES.og,
        width: 1200,
        height: 630,
        alt: `${RESTAURANT.name} — ${RESTAURANT.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [IMAGES.og],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
