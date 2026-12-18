import SplitHeading from "../components/SplitHeading";
import { PROFILE } from "../data/profile";

const PILLARS = [
  {
    num: "01",
    title: "Curious by nature.",
    description:
      "Constantly diving into the under-the-hood workings of modern web technologies, protocols, and developer ecosystems.",
  },
  {
    num: "02",
    title: "Focused on growth.",
    description:
      "Iterating daily through coding challenges, clean system architecture, and practical engineering concepts.",
  },
  {
    num: "03",
    title: "Always building.",
    description:
      "Translating conceptual designs into working prototypes and full-stack products that solve actual needs.",
  },
];

const FOCUS_AREAS = [
  "Modern Web Development",
  "Full-Stack Apps",
  "RESTful APIs",
  "Databases & MongoDB",
  "AI & LLM Integrations",
  "DSA & Problem Solving",
  "Cloud Deployments",
  "Continuous Learning",
];

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="two">
        {/* Left Column: Heading, Lead paragraph & Story */}
        <div>
          <SplitHeading
            eyebrow="The Story"
            lines={["Curious by nature.", "Always building."]}
          />

          <p className="lead rv" style={{ "--dl": "0.1s" }}>
            I'm a Computer Science Engineering student and full-stack developer based in {PROFILE.location}. I turn abstract requirements into fast, intuitive web apps — React and Tailwind on the front, Node.js, Express, and MongoDB on the back — and explore AI integrations that genuinely improve user workflows.
          </p>

          <p className="body mut rv" style={{ marginTop: "1.5rem", "--dl": "0.18s", maxWidth: "48ch" }}>
            From crafting responsive interfaces to engineering backend micro-services and connecting real-world APIs, I enjoy the entire lifecycle of software creation. When I'm not writing production code, I'm sharpening my problem-solving skills in Data Structures & Algorithms and experimenting with new tech.
          </p>

          {/* Academic badge card */}
          <div
            className="card rv"
            style={{ marginTop: "2.5rem", padding: "1.75rem", "--dl": "0.24s" }}
          >
            <span className="tag">Academic Focus · Pursuing</span>
            <h3 className="t3" style={{ fontSize: "1.35rem", marginTop: "0.5rem" }}>
              {PROFILE.degree}
            </h3>
            <p className="mut" style={{ marginTop: "0.25rem", fontSize: "0.95rem" }}>
              {PROFILE.university}
            </p>
            <div style={{ marginTop: "0.85rem" }}>
              <span
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--acc)",
                  background: "color-mix(in srgb, var(--acc) 12%, transparent)",
                  padding: "0.25rem 0.65rem",
                  borderRadius: "0.375rem",
                }}
              >
                CGPA: {PROFILE.cgpa}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Numbered Pillars & Chips */}
        <div>
          <ul className="pl">
            {PILLARS.map((pillar, idx) => (
              <li
                key={pillar.num}
                className="rv"
                style={{ "--dl": `${idx * 0.1}s` }}
              >
                <b className="n">{pillar.num}</b>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "2.5rem" }}>
            <span
              className="sm"
              style={{ display: "block", marginBottom: "1rem" }}
            >
              Key Disciplines & Core Stack
            </span>
            <div className="chips rv" style={{ "--dl": "0.3s" }}>
              {FOCUS_AREAS.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}