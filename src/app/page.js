
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import DreamHome from "../components/DreamHome";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import FAQ from "../components/FAQ";
import MapSection from "../components/MapSection";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DreamHome />
        <Services />
        <Gallery />
        <FAQ />
        <MapSection />
      </main>
      <Contact />
    </div>
  );
}
