import { useEffect, useRef, useState } from "react";
import SplitHeading from "../components/SplitHeading";
import { experiences } from "../data/experience";

export default function Experience() {
  const exp = experiences[0];
  const deliveries = exp.deliveries || [];
  const totalDeliveries = deliveries.length;
  const deliveriesLabel =
    totalDeliveries < 10 ? `0${totalDeliveries}` : String(totalDeliveries);

  const trackWrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const viewportRef = useRef(null);
  const hTrackRef = useRef(null);
  const progressFillRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const wrapper = trackWrapperRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const hTrack = hTrackRef.current;
    if (!wrapper || !sticky || !viewport || !hTrack || totalDeliveries <= 1) return;

    const mediaDesktop = window.matchMedia("(min-width: 768px)");
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;

    const updateHorizontalScroll = () => {
      rafId = 0;

      if (!mediaDesktop.matches || mediaReduced.matches) {
        hTrack.style.transform = "";
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = "scaleX(1)";
        }
        return;
      }

      const wrapperRect = wrapper.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(sticky).top) || 72;
      const scrollable = wrapper.offsetHeight - sticky.offsetHeight;

      if (scrollable <= 0) {
        hTrack.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const raw = (stickyTop - wrapperRect.top) / scrollable;
      const progress = Math.max(0, Math.min(1, raw));

      const maxShift = Math.max(0, hTrack.scrollWidth - viewport.clientWidth);
      const translateX = -progress * maxShift;

      hTrack.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;

      if (progressFillRef.current) {
        const minScale = 1 / totalDeliveries;
        const scale = minScale + progress * (1 - minScale);
        progressFillRef.current.style.transform = `scaleX(${scale.toFixed(4)})`;
      }

      const nextIdx = Math.min(
        totalDeliveries - 1,
        Math.round(progress * (totalDeliveries - 1))
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateHorizontalScroll);
      }
    };

    updateHorizontalScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [totalDeliveries]);

  const scrollToSlide = (idx) => {
    const wrapper = trackWrapperRef.current;
    const sticky = stickyRef.current;
    if (!wrapper || !sticky) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    const stickyTop = parseFloat(getComputedStyle(sticky).top) || 72;
    const wrapperDocTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, wrapper.offsetHeight - sticky.offsetHeight);
    const targetProgress = totalDeliveries > 1 ? idx / (totalDeliveries - 1) : 0;
    const targetY = wrapperDocTop - stickyTop + targetProgress * scrollable;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section className="sec" id="experience">
      <div ref={trackWrapperRef} className="ex-scroll-track">
        <div ref={stickyRef} className="ex-sticky">
          <div className="hdr">
            <SplitHeading
              eyebrow="Experience"
              lines={["Practical experience."]}
            />
            <span className="sm">
              0{activeIndex + 1} / {deliveriesLabel} · Scroll to explore
            </span>
          </div>

          <div className="ex" id="ex">
            <article className="ex-shell card rv">
              {/* Header Bar: Company Logo, Role, Metadata & Live Status */}
              <div className="ex-head">
                <div className="ex-brand">
                  {exp.logo && (
                    <div className="ex-logo" title={exp.company}>
                      <img
                        src={`/${exp.logo.replace(/^\//, "")}`}
                        alt={`${exp.company} Logo`}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div>
                    <h3 className="t3">
                      {exp.company} — {exp.role}
                    </h3>
                    <p className="tag" style={{ marginTop: "0.35rem" }}>
                      {exp.domain} · {exp.location}
                    </p>
                  </div>
                </div>

                <div className="ex-period chip sm">
                  <span className="ex-dot" aria-hidden="true" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Executive Summary + Architectural Metrics Strip */}
              <div className="ex-overview">
                <p className="ex-summary body">{exp.summary}</p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="ex-metrics">
                    {exp.highlights.map((item) => (
                      <div key={item.title} className="ex-metric">
                        <span className="ex-metric-val dsp">{item.label}</span>
                        <span className="ex-metric-title">{item.title}</span>
                        <span className="ex-metric-note mut">{item.note}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Horizontal Scroll Deliveries Showcase */}
              {deliveries.length > 0 && (
                <div className="ex-deliveries">
                  <div className="ex-del-hdr">
                    <div className="ex-steps" role="tablist" aria-label="Shipped client websites">
                      {deliveries.map((site, sIdx) => (
                        <button
                          key={site.name}
                          type="button"
                          role="tab"
                          aria-selected={activeIndex === sIdx}
                          className={`ex-step ${activeIndex === sIdx ? "active" : ""}`}
                          onClick={() => scrollToSlide(sIdx)}
                        >
                          <span className="ex-step-num">{site.number}</span>
                          <span className="ex-step-name">{site.name}</span>
                        </button>
                      ))}
                    </div>

                    <div className="ex-progress-bar" aria-hidden="true">
                      <span ref={progressFillRef} className="ex-progress-fill" />
                    </div>
                  </div>

                  <div ref={viewportRef} className="ex-h-viewport">
                    <div ref={hTrackRef} className="ex-h-track">
                      {deliveries.map((site, sIdx) => (
                        <div
                          key={site.name}
                          className={`ex-slide ${activeIndex === sIdx ? "is-active" : ""}`}
                        >
                          <div className="ex-slide-main">
                            <div className="ex-del-top">
                              <span className="ex-del-num dsp">
                                {site.number} / {deliveriesLabel}
                              </span>
                              <span className="ex-del-type">{site.type}</span>
                            </div>

                            <h4 className="ex-slide-title">{site.name}</h4>
                            <p className="ex-slide-desc mut">{site.description}</p>

                            <div className="ex-del-foot">
                              <div className="ex-del-tags">
                                {site.technologies.map((tech) => (
                                  <span key={tech}>{tech}</span>
                                ))}
                              </div>

                              {site.url && (
                                <a
                                  href={site.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ex-slide-cta"
                                  aria-label={`Visit ${site.name} live website (${site.url})`}
                                >
                                  <span>Visit Live Site</span>
                                  <span className="ex-cta-arrow" aria-hidden="true">↗</span>
                                </a>
                              )}
                            </div>
                          </div>

                          <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ex-slide-preview"
                            aria-label={`Open ${site.name} (${site.domain})`}
                          >
                            <div className="ex-preview-bar">
                              <span className="ex-preview-dots" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                              </span>
                              <span className="ex-preview-url">{site.domain}</span>
                              <span className="ex-preview-ext">↗</span>
                            </div>

                            <div className="ex-preview-shot">
                              {site.image ? (
                                <img
                                  src={`/${site.image.replace(/^\//, "")}`}
                                  alt={`${site.name} live website preview`}
                                  loading="lazy"
                                />
                              ) : (
                                <div className="ex-preview-body">
                                  <span className="ex-preview-kicker">Production Deployment</span>
                                  <strong className="ex-preview-brand dsp">{site.name}</strong>
                                  {site.scope && (
                                    <ul className="ex-preview-scope">
                                      {site.scope.map((item) => (
                                        <li key={item}>{item}</li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              )}
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Core Stack Strip */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="ex-stack">
                  <span className="sm">Core Stack &amp; Tooling</span>
                  <div className="chips">
                    {exp.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
