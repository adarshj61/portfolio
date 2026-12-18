import { projects } from "../data/projects";

export default function Projects() {
  const countStr = projects.length < 10 ? `0${projects.length}` : projects.length;

  return (
    <section className="sec" id="projects">
      <div className="hdr">
        <div>
          <div className="eb">Selected Work</div>
          <h2 className="h2 dsp hd rv-h" style={{ maxWidth: "16ch" }}>
            <span className="ln">
              <span>Things I've</span>
            </span>
            <span className="ln">
              <span>built.</span>
            </span>
          </h2>
        </div>
        <span className="sm" id="pc">
          {countStr} / Projects
        </span>
      </div>

      <ul className="pg" id="pg">
        {projects.map((project, idx) => (
          <li
            key={project.id || idx}
            className="pj rv"
            style={{ "--dl": `${(idx % 2) * 0.12}s` }}
          >
            {/* Visual Container */}
            <div className="vis">
              {project.image ? (
                <>
                  <img
                    src={`/${project.image.replace(/^\//, "")}`}
                    alt={`${project.title} Preview`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="vis-overlay">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        width: "100%",
                      }}
                    >
                      <span
                        className="sm"
                        style={{
                          background: "rgba(0, 0, 0, 0.65)",
                          padding: "0.25rem 0.6rem",
                          borderRadius: "0.35rem",
                          backdropFilter: "blur(6px)",
                          color: "#fff",
                        }}
                      >
                        {project.category}
                      </span>
                      <span
                        className="dsp"
                        style={{
                          fontSize: "1.4rem",
                          color: "var(--acc)",
                          textShadow: "0 2px 8px rgba(0, 0, 0, 0.8)",
                        }}
                      >
                        {project.number}
                      </span>
                    </div>

                    <div className="chips" style={{ gap: "0.35rem" }}>
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          style={{
                            background: "rgba(0, 0, 0, 0.7)",
                            borderColor: "rgba(255, 255, 255, 0.2)",
                            color: "#fff",
                            backdropFilter: "blur(4px)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <span className="sm">{project.category}</span>
                  <span className="dsp">{project.title}</span>
                  <div className="chips" style={{ gap: "0.35rem" }}>
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Details Row */}
            <div className="row">
              <div>
                <h3 className="t3">{project.title}</h3>
                <p className="mut body" style={{ marginTop: "0.5rem", maxWidth: "44ch" }}>
                  {project.description}
                </p>

                {/* Key capabilities pills if present */}
                {project.features && (
                  <div
                    style={{
                      marginTop: "0.85rem",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.4rem",
                    }}
                  >
                    {project.features.map((feat) => (
                      <span
                        key={feat}
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--muted)",
                          background: "color-mix(in srgb, var(--fg) 4%, transparent)",
                          padding: "0.2rem 0.55rem",
                          borderRadius: "0.25rem",
                          border: "1px solid var(--line)",
                        }}
                      >
                        • {feat}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="lk">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} Source Code on GitHub`}
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} Live Application`}
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>

              <span
                className="sm"
                style={{
                  color: "var(--acc)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {project.number}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
