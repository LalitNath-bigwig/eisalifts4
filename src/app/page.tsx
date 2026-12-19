import Clients from "@/components/Clients";
import Collection from "@/components/Collection";
import Contact from "@/components/Contact";
import Craft from "@/components/Craft";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Survey from "@/components/Survey";
import Technology from "@/components/Technology";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Collection />
        <Technology />
        <Craft />
        <Clients />
        <Survey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
