import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { PROFILE, RESUME_URL } from "../data/profile";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Involvement", href: "#involvement" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const handleLinkClick = (e, targetHref) => {
    setMenuOpen(false);
    document.body.classList.remove("mo");

    if (targetHref.startsWith("#")) {
      const targetElement = document.querySelector(targetHref);
      if (targetElement) {
        e.preventDefault();
        if (window.__lenis) {
          window.__lenis.scrollTo(targetElement);
        } else {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const toggleMobileMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add("mo");
      } else {
        document.body.classList.remove("mo");
      }
      return next;
    });
  };

  return (
    <>
      <header>
        <nav>
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, "#top")}
            className="logo"
            aria-label={`${PROFILE.name} - Top`}
          >
            <span className="logo-name">{PROFILE.name}</span>
          </a>

          <div className="nl" id="nl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume (opens in new tab)"
            >
              Resume ↗
            </a>
            <button
              type="button"
              className="tg"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
              <span>{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>

          <button
            type="button"
            className="bg"
            id="bg"
            onClick={toggleMobileMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <i />
            <i />
            <i />
          </button>
        </nav>
      </header>

      {/* Fullscreen Mobile Overlay Menu */}
      <div id="menu" role="dialog" aria-modal="true" aria-hidden={!menuOpen}>
        {navLinks.map((link, idx) => (
          <a
            key={link.name}
            className="dsp"
            href={link.href}
            style={{ transitionDelay: `${120 + idx * 50}ms` }}
            onClick={(e) => handleLinkClick(e, link.href)}
          >
            {link.name}
          </a>
        ))}
        <a
          className="dsp"
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ transitionDelay: `${120 + navLinks.length * 50}ms`, color: "var(--acc)" }}
          onClick={() => {
            setMenuOpen(false);
            document.body.classList.remove("mo");
          }}
        >
          Resume ↗
        </a>
        <div style={{ marginTop: "1.5rem" }}>
          <button
            type="button"
            className="tg"
            onClick={toggleTheme}
            style={{ fontSize: "1rem", padding: "0.75rem 1.25rem" }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
            <span>{isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
          </button>
        </div>
      </div>
    </>
  );
}