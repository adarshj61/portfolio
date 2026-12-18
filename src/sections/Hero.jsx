import { useEffect, useRef } from "react";
import { PROFILE } from "../data/profile";

const ROLES = ["Full-Stack", "Developer", "Problem Solver", "Builder"];

export default function Hero() {
  const firstName = "Adarsh";
  const lastName = "Jaiswal";
  const heroRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const updatePointerTilt = (hx, hy) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = heroRef.current;
      if (!el) return;
      el.style.setProperty("--hx", hx.toFixed(3));
      el.style.setProperty("--hy", hy.toFixed(3));
    });
  };

  const handlePicPointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    heroRef.current?.classList.add("pic-hovered");
  };

  const handlePicPointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const hx = Math.max(-1, Math.min(1, nx));
    const hy = Math.max(-1, Math.min(1, ny));
    updatePointerTilt(hx, hy);
  };

  const handlePicPointerLeave = () => {
    heroRef.current?.classList.remove("pic-hovered");
    updatePointerTilt(0, 0);
  };

  const handleCueClick = (e) => {
    e.preventDefault();
    const aboutSec = document.querySelector("#about");
    if (aboutSec) {
      if (window.__lenis) {
        window.__lenis.scrollTo(aboutSec);
      } else {
        aboutSec.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section ref={heroRef} id="top" className="sec" style={{ padding: 0 }}>
      {/* Top row: Roles on left, Bio and Availability on right */}
      <div className="top">
        <h2 className="roles dsp" id="roles">
          {ROLES.map((role, idx) => (
            <span key={role}>
              <b style={{ "--d": `${0.15 + idx * 0.08}s` }}>{role}</b>
            </span>
          ))}
        </h2>

        <div className="top-meta">
          <p className="body mut" id="bio" style={{ "--d": "0.4s" }}>
            {PROFILE.bio}
          </p>
          <div
            className="chip"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.75rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              padding: "0.35rem 0.75rem",
              borderRadius: "999px",
            }}
          >
            <span
              style={{
                width: "0.5rem",
                height: "0.5rem",
                borderRadius: "999px",
                background: "#10B981",
                display: "inline-block",
                boxShadow: "0 0 8px rgba(16, 185, 129, 0.6)",
              }}
            />
            <span>{PROFILE.availability}</span>
          </div>
        </div>
      </div>

      {/* Subtle Ambient Hover Glow Behind Portrait */}
      <div className="pic-glow" aria-hidden="true" />

      {/* Real Profile Cutout */}
      <div className="pic">
        <img
          src="/profile.webp"
          alt={PROFILE.name}
          loading="eager"
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div
          className="pic-hitbox"
          onPointerEnter={handlePicPointerEnter}
          onPointerMove={handlePicPointerMove}
          onPointerLeave={handlePicPointerLeave}
          aria-hidden="true"
        />
      </div>

      {/* Massive Background Display Typography */}
      <h1 className="name dsp" id="name" aria-label={PROFILE.name}>
        <span>
          {firstName.split("").map((char, i) => (
            <i
              key={i}
              className="ch"
              style={{ "--d": `${i * 0.052}s`, fontStyle: "normal" }}
            >
              {char}
            </i>
          ))}
        </span>
        <span>
          {lastName.split("").map((char, i) => (
            <i
              key={i}
              className="ch"
              style={{ "--d": `${0.24 + i * 0.052}s`, fontStyle: "normal" }}
            >
              {char}
            </i>
          ))}
        </span>
      </h1>

      {/* Gradient Fade Overlapping Base of Portrait */}
      <div className="fade" />

      {/* Interactive Scroll Cue */}
      <a
        href="#about"
        onClick={handleCueClick}
        className="cue"
        style={{ "--d": "0.9s", cursor: "pointer" }}
        aria-label="Scroll to enter"
      >
        Scroll to enter
      </a>
    </section>
  );
}