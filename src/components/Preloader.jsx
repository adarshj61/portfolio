import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile";

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState("running"); // 'running' | 'fade' | 'out' | 'done'
  const preRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const finishedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishPreloader = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.classList.add("go");
    setPhase("done");
    if (onCompleteRef.current) onCompleteRef.current();
  };

  useEffect(() => {
    // If user prefers reduced motion, skip preloader
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishPreloader();
      return;
    }

    window.scrollTo(0, 0);
    if (window.__lenis) {
      window.__lenis.stop();
    }

    // Pre-decode hero portrait while preloader counts so reveal has no frame drop
    const heroImg = document.querySelector(".pic img");
    if (heroImg && typeof heroImg.decode === "function") {
      heroImg.decode().catch(() => {});
    }

    const duration = 1400; // 1.4 seconds
    let start = null;
    let lastCount = -1;
    let animId = 0;
    let fadeTimer = 0;
    let goTimer = 0;
    let fallbackTimer = 0;
    let innerRaf = 0;

    const frame = (now) => {
      if (start === null) start = now;
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = Math.round(progress * 100);

      if (eased !== lastCount) {
        lastCount = eased;
        setCount(eased);
      }

      if (progress < 1) {
        animId = requestAnimationFrame(frame);
      } else {
        setPhase("fade");
        fadeTimer = window.setTimeout(() => {
          innerRaf = requestAnimationFrame(() => {
            setPhase("out");
            goTimer = window.setTimeout(() => {
              document.body.classList.add("go");
            }, 140);
            fallbackTimer = window.setTimeout(() => {
              finishPreloader();
            }, 800);
          });
        }, 220);
      }
    };

    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(innerRaf);
      clearTimeout(fadeTimer);
      clearTimeout(goTimer);
      clearTimeout(fallbackTimer);
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, []);

  const handleTransitionEnd = (e) => {
    if (e.target !== preRef.current || e.propertyName !== "transform") return;
    if (phase === "out") {
      finishPreloader();
    }
  };

  if (phase === "done") return null;

  const isFading = phase === "fade" || phase === "out";

  return (
    <div
      ref={preRef}
      id="pre"
      className={`${isFading ? "pre-fade" : ""} ${phase === "out" ? "out" : ""}`.trim()}
      onTransitionEnd={handleTransitionEnd}
      aria-hidden="true"
    >
      <span className="b dsp">{PROFILE.name}</span>
      <span className="n dsp">
        <b id="cnt" style={{ fontWeight: 400 }}>
          {count}
        </b>
        <i>%</i>
      </span>
    </div>
  );
}
