import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Network from "./components/Network";
import Segments from "./components/Segments";
import Timeline from "./components/Timeline";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Network />
      <Segments />
      <Timeline />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}