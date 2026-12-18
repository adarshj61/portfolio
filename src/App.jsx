import { useEffect } from "react";
import Lenis from "lenis";
import { ThemeProvider } from "./context/ThemeContext";
import SEO from "./components/SEO";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Involvement from "./sections/Involvement";
import Contact from "./sections/Contact";

export default function App() {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling
    let lenis = null;
    let rafId = null;

    try {
      lenis = new Lenis({
        smoothWheel: true,
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      window.__lenis = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    } catch (err) {
      console.warn("Lenis initialization error:", err);
    }

    // 2. Adaptive Scale for Ultra-wide displays (> 1920px)
    const handleAdaptiveScale = () => {
      const w = window.innerWidth;
      const s = 16 - (16 * (((1920 - w) / 1920) * 100 * 0.6666)) / 100;
      if (s > 16) {
        document.documentElement.style.fontSize = `${s}px`;
      } else {
        document.documentElement.style.removeProperty("font-size");
      }
    };
    handleAdaptiveScale();
    window.addEventListener("resize", handleAdaptiveScale);

    // 3. Scroll Reveal via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const observeElements = () => {
      const revealElements = document.querySelectorAll(".rv, .rv-h");
      revealElements.forEach((el) => observer.observe(el));
    };

    // Initial pass + slight timeout to catch React hydrated elements
    observeElements();
    const timeoutId = setTimeout(observeElements, 250);

    // 4. Smooth Anchor Click Handler
    const handleHashClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      document.body.classList.remove("mo");
      if (window.__lenis) {
        window.__lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };
    document.addEventListener("click", handleHashClick);

    return () => {
      window.removeEventListener("resize", handleAdaptiveScale);
      document.removeEventListener("click", handleHashClick);
      clearTimeout(timeoutId);
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <SEO />
      <Preloader
        onComplete={() => {
          if (window.__lenis) {
            window.__lenis.start();
          }
        }}
      />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Involvement />
        <Contact />
      </main>

      <Footer />
    </ThemeProvider>
  );
}