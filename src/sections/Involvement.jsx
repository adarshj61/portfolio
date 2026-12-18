import { useEffect, useRef, useState } from "react";
import SplitHeading from "../components/SplitHeading";

const INVOLVEMENTS = [
  {
    number: "01",
    category: "Collaborative Sprints & Hackathons",
    title: "NASA Space Apps Challenge Participant",
    description:
      "Participated in time-constrained team sprints, collaborating with peers to design, architect, and deliver functional full-stack web prototypes.",
    image: "/inv-nasa.webp",
    imageFit: "contain",
    imagePos: "center center",
  },
  {
    number: "02",
    category: "Engineer Day Events",
    title: "Technical Event Volunteer",
    description:
      "Engaged in campus technical symposiums, coding competitions, and peer problem-solving sessions centered on software engineering.",
    image: "/inv-engineer.webp",
    imageFit: "cover",
    imagePos: "center 72%",
  },
  {
    number: "03",
    category: "Workshops & Technical Upskilling",
    title: "Hands-on Workshop Participant",
    description:
      "Actively attended hands-on technical workshops exploring modern web development stacks, developer tooling, and API architectures.",
    image: "/inv-workshop.webp",
    imageFit: "cover",
    imagePos: "center center",
  },
  {
    number: "04",
    category: "Active Volunteer & Peer Mentorship",
    title: "Training & Placement Cell",
    description:
      "Actively contributed to the Training & Placement Cell by supporting student activities, coordinating placement-related initiatives, and helping peers with relevant information and guidance.",
    image: "/inv-tnp.webp",
    imageFit: "cover",
    imagePos: "center 42%",
  },
];

export default function Involvement() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (activePhotoIdx === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActivePhotoIdx(null);
      } else if (e.key === "ArrowRight") {
        setActivePhotoIdx((prev) => (prev + 1) % INVOLVEMENTS.length);
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIdx(
          (prev) => (prev - 1 + INVOLVEMENTS.length) % INVOLVEMENTS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIdx]);

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    sectionRef.current?.classList.add("inv-active");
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
      el.style.setProperty("--ix", `${x.toFixed(1)}px`);
      el.style.setProperty("--iy", `${y.toFixed(1)}px`);
    });
  };

  const handlePointerLeave = () => {
    sectionRef.current?.classList.remove("inv-active");
  };

  const activeItem =
    activePhotoIdx !== null ? INVOLVEMENTS[activePhotoIdx] : null;

  return (
    <section
      ref={sectionRef}
      className="sec"
      id="involvement"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="inv-bg" aria-hidden="true">
        <div className="inv-bg-glow" />
      </div>

      <div className="inv-content">
        <div className="hdr">
          <SplitHeading
            eyebrow="Involvement"
            lines={["Beyond the code."]}
          />
          <span className="sm">04 / Moments · Click photo to expand</span>
        </div>

        <div className="ig" id="ig">
          {INVOLVEMENTS.map((item, idx) => (
            <article
              key={item.title}
              className="card inv-card rv"
              style={{ "--dl": `${(idx % 2) * 0.08}s` }}
            >
              <button
                type="button"
                className="inv-media"
                onClick={() => setActivePhotoIdx(idx)}
                aria-label={`View full photo for ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    objectFit: item.imageFit,
                    objectPosition: item.imagePos,
                  }}
                />
                <span className="inv-num dsp">{item.number}</span>
                <span className="inv-zoom">Expand ↗</span>
              </button>

              <div className="inv-body">
                <span className="tag">{item.category}</span>
                <h3 className="t3 inv-title">{item.title}</h3>
                <p className="mut inv-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Full Photo Inspection */}
      {activeItem && (
        <div
          className="inv-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActivePhotoIdx(null)}
        >
          <div
            className="inv-lb-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inv-lb-top">
              <div>
                <span className="tag">{activeItem.category}</span>
                <h3 className="t3" style={{ fontSize: "1.3rem", marginTop: "0.25rem" }}>
                  {activeItem.title}
                </h3>
              </div>

              <div className="inv-lb-actions">
                <button
                  type="button"
                  className="inv-lb-btn"
                  onClick={() =>
                    setActivePhotoIdx(
                      (activePhotoIdx - 1 + INVOLVEMENTS.length) %
                        INVOLVEMENTS.length
                    )
                  }
                  aria-label="Previous photo"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="inv-lb-btn"
                  onClick={() =>
                    setActivePhotoIdx((activePhotoIdx + 1) % INVOLVEMENTS.length)
                  }
                  aria-label="Next photo"
                >
                  →
                </button>
                <button
                  type="button"
                  className="inv-lb-btn inv-lb-close"
                  onClick={() => setActivePhotoIdx(null)}
                  aria-label="Close photo preview"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="inv-lb-frame">
              <img src={activeItem.image} alt={activeItem.title} />
            </div>

            <p className="mut" style={{ fontSize: "0.92rem", lineHeight: 1.5 }}>
              {activeItem.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
