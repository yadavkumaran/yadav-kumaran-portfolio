import { lazy, Suspense, useEffect } from "react";
import AOS from "aos";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import CustomCursor from "./components/CustomCursor.jsx";

gsap.registerPlugin(ScrollTrigger);

const About = lazy(() => import("./components/About.jsx"));
const Skills = lazy(() => import("./components/Skills.jsx"));
const Projects = lazy(() => import("./components/Projects.jsx"));
const Experience = lazy(() => import("./components/Experience.jsx"));
const Achievements = lazy(() => import("./components/Achievements.jsx"));
const Services = lazy(() => import("./components/Services.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));

export default function App() {
  useEffect(() => {
    AOS.init({ once: true, duration: 850, easing: "ease-out-cubic" });

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.85
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const reveals = gsap.utils.toArray("[data-reveal]");
    reveals.forEach((element) => {
      gsap.fromTo(
        element,
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%"
          }
        }
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="section-shell loading-shell">Loading portfolio sections...</div>}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Services />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
