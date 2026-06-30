import { Nav }      from "./components/Nav";
import { Hero }     from "./components/Hero";
import { Marquee }  from "./components/Marquee";
import { Menu }     from "./components/Menu";
import { Nosotros } from "./components/Nosotros";
import { Footer }   from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Menu />
        <Nosotros />
      </main>
      <Footer />
    </>
  );
}
