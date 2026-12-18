import { useEffect, useRef } from "react";
import SplitHeading from "../components/SplitHeading";
import { skillCategories } from "../data/skills";

const TECH_ICONS = [
  {
    name: "React",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#111111" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <path d="M8.5 16V8.5L17.2 18.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8.5V13.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
        <path d="M11 12.2v4.3a1.7 1.7 0 0 1-3 1" stroke="#111111" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M17.5 12.6c-.4-.6-1.1-.8-1.9-.6-.8.2-1.3.8-1.1 1.4.2.7.9.9 1.7 1.2.9.3 1.5.7 1.4 1.6-.1.9-.9 1.4-1.9 1.3-.8-.1-1.5-.5-1.8-1.1" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
        <path d="M6.8 11.8h4.8M9.2 11.8V18" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M17.6 12.6c-.4-.6-1.1-.8-1.9-.6-.8.2-1.2.8-1.1 1.4.2.7.9.9 1.7 1.2.9.3 1.5.7 1.4 1.6-.1.9-.9 1.4-1.9 1.3-.8-.1-1.5-.5-1.8-1.1" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    svg: (
      <svg viewBox="0 0 24 24" fill="#38BDF8">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.4 10.85 14.55 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.6 7.15 14.45 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.4 16.85 9.55 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.6 13.15 9.45 12 7 12Z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2.2 20.5 7.1v9.8L12 21.8l-8.5-4.9V7.1L12 2.2Z" fill="#5FA04E" />
        <path d="M9 15.2V8.8l6 6.4V8.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Arduino",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7.5 16a4 4 0 1 1 0-8c2.2 0 3.5 2 4.5 4 1 2 2.3 4 4.5 4a4 4 0 1 0 0-8c-2.2 0-3.5 2-4.5 4-1 2-2.3 4-4.5 4Z" stroke="#00979D" strokeWidth="2" />
        <path d="M6 12h3M15 12h3M16.5 10.5v3" stroke="#00979D" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "ESP8266",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M9 2.5V6M12 2.5V6M15 2.5V6M9 18v3.5M12 18v3.5M15 18v3.5M2.5 9H6M2.5 12H6M2.5 15H6M18 9h3.5M18 12h3.5M18 15h3.5" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="6" y="6" width="12" height="12" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.3" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#E7352C" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2.4c2.8 3.2 4.8 6.4 4.8 9.9 0 3.4-2 5.9-4.8 7.6-2.8-1.7-4.8-4.2-4.8-7.6 0-3.5 2-6.7 4.8-9.9Z" fill="#47A248" />
        <path d="M12 8.5v13.2" stroke="#B8E0B4" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "HTML5",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3Z" fill="#E34F26" />
        <path d="M12 4.8v14.3l5.1-1.6L18.2 4.8H12Z" fill="#EF652A" />
        <path d="M7.8 8h8.4l-.3 2.3H10.2l.2 2.1h5.3l-.5 4.2-3.2 1-3.2-1-.2-2.2h2.2l.1 1 1.1.3 1.1-.3.2-1.8H8.4L7.8 8Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "CSS3",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3Z" fill="#1572B6" />
        <path d="M12 4.8v14.3l5.1-1.6L18.2 4.8H12Z" fill="#33A9DC" />
        <path d="M7.8 8h8.4l-.3 2.2H12l3.7 1.5-.4 4.9-3.3 1-3.3-1-.2-2.1h2.2l.1.9 1.2.4 1.2-.4.2-1.9H8.3l-.2-2.1h4.1L7.8 8Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Vite",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M21 4.5 12.5 20.5a.6.6 0 0 1-1 0L3 4.5a.6.6 0 0 1 .65-.88L12 5.2l8.35-1.58A.6.6 0 0 1 21 4.5Z" fill="#646CFF" />
        <path d="M15.8 3.2 9.8 4.4l-.5 6.8 2.4-.6-.6 4.2 3.8-6.4-2.3.5 1.1-5.7Z" fill="#FFCA28" />
      </svg>
    ),
  },
  {
    name: "Git",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="4.9" y="4.9" width="14.2" height="14.2" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="10" cy="8.5" r="1.4" fill="#FFFFFF" />
        <circle cx="10" cy="15.5" r="1.4" fill="#FFFFFF" />
        <circle cx="14.5" cy="12" r="1.4" fill="#FFFFFF" />
        <path d="M10 9.9v4.2M10.9 9.2l2.6 2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "GSAP",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#88CE02" />
        <path d="M15.5 9.2a4.5 4.5 0 1 0 1 4.3h-4.2" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Postman",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
        <path d="M8.5 14.8 14.8 8.5M14.8 8.5h-3.8M14.8 8.5v3.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const BG_ROW_OFFSETS = [0, 4, 8, 12];

function TechIconRows() {
  return BG_ROW_OFFSETS.map((offset, rIdx) => {
    const ordered = [
      ...TECH_ICONS.slice(offset),
      ...TECH_ICONS.slice(0, offset),
    ];
    const looped = [...ordered, ...ordered];

    return (
      <div
        key={rIdx}
        className={`sk-bg-row ${rIdx % 2 === 1 ? "rev" : ""}`}
      >
        <div className="sk-icon-track">
          {looped.map((item, iIdx) => (
            <span key={`${item.name}-${iIdx}`} className="sk-bg-icon">
              {item.svg}
            </span>
          ))}
        </div>
      </div>
    );
  });
}

export default function Skills() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);

  const totalSkills = skillCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );
  const categoriesLabel =
    skillCategories.length < 10
      ? `0${skillCategories.length}`
      : String(skillCategories.length);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    sectionRef.current?.classList.add("sk-active");
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--sx", `${x.toFixed(1)}px`);
      el.style.setProperty("--sy", `${y.toFixed(1)}px`);
    });
  };

  const handlePointerLeave = () => {
    sectionRef.current?.classList.remove("sk-active");
  };

  return (
    <section
      ref={sectionRef}
      className="sec"
      id="skills"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Interactive Colorful Tech Stack Logo Icons Background */}
      <div className="sk-bg" aria-hidden="true">
        <div className="sk-grid-lines" />
        <div className="sk-bg-layer sk-bg-base">
          <TechIconRows />
        </div>
        <div className="sk-bg-layer sk-bg-glow">
          <TechIconRows />
        </div>
      </div>

      <div className="sk-content">
        <div className="hdr">
          <SplitHeading
            eyebrow="Skills"
            lines={["Tools I use to build."]}
          />
          <span className="sm">
            {categoriesLabel} / Disciplines · {totalSkills} Technologies
          </span>
        </div>

        <div className="sk" id="sk">
          {skillCategories.map((cat, idx) => (
            <article
              key={cat.title}
              className="card sk-card rv"
              style={{ "--dl": `${idx * 0.06}s` }}
            >
              <div className="sk-card-top">
                <h3>{cat.title}</h3>
                <span className="sk-card-num dsp">{cat.number}</span>
              </div>
              <p>{cat.description}</p>
              <div className="chips">
                {cat.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
