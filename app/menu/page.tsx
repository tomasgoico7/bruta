import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { FullMenu } from "../components/FullMenu";
import { RESTAURANT } from "../lib/data";

export const metadata: Metadata = {
  title: `Menú — ${RESTAURANT.name} | ${RESTAURANT.tagline}`,
  description:
    "Carta completa: hamburguesas a la parrilla, veggies, papas, guarniciones, postres, cervezas artesanales y milkshakes.",
};

export default function MenuPage() {
  return (
    <>
      <Nav />
      <FullMenu />
      <Footer />
    </>
  );
}
