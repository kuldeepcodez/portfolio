import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Writing } from "@/components/sections/Writing";
import { JsonLd } from "@/components/ui/JsonLd";
import { profileJsonLd } from "@/lib/structuredData";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <JsonLd data={profileJsonLd} />
      <Header />
      <main id="main-content">
        <Hero />
        <hr className="section-divider" />
        <About />
        <hr className="section-divider" />
        <Projects />
        <hr className="section-divider" />
        <Experience />
        <Skills />
        <Writing />
        <hr className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
