import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Footprint from "@/components/Footprint";
import Team from "@/components/Team";
import UniqueIPs from "@/components/UniqueIPs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Footprint />
      <Team />
      <UniqueIPs />
      <Contact />
      <Footer />
    </main>
  );
}
