import { useEffect, useRef } from "react";
import SplitHeading from "../components/SplitHeading";
import { PROFILE } from "../data/profile";

const COURSEWORK = [
  "Data Structures & Algorithms",
  "DBMS & SQL",
  "OOP (Java)",
  "Operating Systems",
  "Computer Networks",
  "Computer Graphics",
  "Software Engineering",
  "Web Technologies",
];

export default function Education() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);

  const [cgpaValue, cgpaScale = "10"] = PROFILE.cgpa
    .split("/")
    .map((part) => part.trim());
  const numericCgpa = parseFloat(cgpaValue) || 8;
  const numericScale = parseFloat(cgpaScale) || 10;
  const cgpaPercent = Math.min(100, Math.max(0, (numericCgpa / numericScale) * 100));

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    sectionRef.current?.classList.add("edu-active");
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
      el.style.setProperty("--ex", `${x.toFixed(1)}px`);
      el.style.setProperty("--ey", `${y.toFixed(1)}px`);
    });
  };

  const handlePointerLeave = () => {
    sectionRef.current?.classList.remove("edu-active");
  };

  return (
    <section
      ref={sectionRef}
      className="sec"
      id="education"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="edu-bg" aria-hidden="true">
        <div className="edu-bg-glow" />
      </div>

      <div className="edu-content">
        <div className="hdr">
          <SplitHeading
            eyebrow="Education"
            lines={["Academic foundation."]}
          />
          <span className="sm">08 / Core CS Subjects</span>
        </div>

        <article className="card edu-shell rv" style={{ "--dl": "0.08s" }}>
          <div className="edu-grid">
            {/* Left Column: Degree, University & Coursework */}
            <div className="edu-main">
              <div className="edu-degree-block">
                <span className="tag">Undergraduate Degree · Pursuing</span>
                <h3 className="t3 edu-degree">{PROFILE.degree}</h3>
                <p className="edu-uni mut">{PROFILE.university}</p>
              </div>

              <div className="edu-coursework">
                <span className="sm edu-cw-label">
                  Relevant Academic Coursework
                </span>
                <ul className="edu-cw-grid">
                  {COURSEWORK.map((course, idx) => (
                    <li key={course} className="edu-cw-item">
                      <span className="edu-cw-num dsp">
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <span className="edu-cw-name">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Monumental CGPA Showcase */}
            <div className="edu-cgpa-panel">
              <div className="edu-cgpa-top">
                <span className="sm">Academic Score</span>
                <span className="edu-cgpa-badge dsp">CGPA</span>
              </div>

              <div className="edu-cgpa-figure" aria-label={`CGPA ${PROFILE.cgpa}`}>
                <span className="edu-cgpa-num dsp">{cgpaValue}</span>
                <span className="edu-cgpa-scale dsp">/ {cgpaScale}</span>
              </div>

              <div className="edu-cgpa-meter">
                <div className="edu-cgpa-track" aria-hidden="true">
                  <span
                    className="edu-cgpa-fill"
                    style={{ "--cgpa-w": `${cgpaPercent}%` }}
                  />
                </div>
                <div className="edu-cgpa-meta">
                  <span className="sm">Cumulative Grade Point Average</span>
                  <span className="edu-cgpa-pct">{cgpaPercent.toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
