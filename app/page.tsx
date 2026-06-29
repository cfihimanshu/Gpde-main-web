import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Problem from "./components/Problem";
import Packages from "./components/Packages";
import Demo from "./components/Demo";
import Features from "./components/Features";
import Process from "./components/Process";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import Partners from "./components/Partners";
import FAQ from "./components/FAQ";
import MediaPartner from "./components/MediaPartner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";
import LeadPopup from "./components/LeadPopup";

export default function Home() {
  return (
    <>
      <Topbar />
      <Navbar />
      <Hero />
      <Marquee />
      <Problem />
      <Benefits />
      {/* <Packages /> */}
      <Demo />
      <Features />
      <Process />
      <Testimonials />
      <Partners />
      <MediaPartner />
      <FAQ />
      <Contact />
      <Footer />
      <StickyCTA />
      {/* <LeadPopup /> */}
    </>
  );
}
