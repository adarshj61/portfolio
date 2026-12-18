import { useEffect, useRef, useState } from "react";
import SplitHeading from "../components/SplitHeading";
import { PROFILE } from "../data/profile";

const CONNECT_LINKS = [
  {
    name: "Instagram",
    handle: "@adarshj61",
    href: "https://www.instagram.com/adarshj61/",
    external: true,
    accent: "#E1306C",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="ig-grad-card" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="45%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#ig-grad-card)" strokeWidth="2" />
        <circle cx="12" cy="12" r="4.2" stroke="url(#ig-grad-card)" strokeWidth="2" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="#DD2A7B" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "Adarsh Jaiswal",
    href: PROFILE.linkedin,
    external: true,
    accent: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0A66C2" />
        <path d="M7.5 10.5v6M7.5 7.6v.1M11.2 16.5v-6m0 2.1c.4-1.3 1.4-2.1 2.7-2.1 1.6 0 2.6 1.1 2.6 3v3" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    handle: "github.com/adarshj61",
    href: PROFILE.github,
    external: true,
    accent: "var(--fg)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "Email",
    handle: PROFILE.email,
    href: PROFILE.emailUrl,
    external: false,
    accent: "#EA4335",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#EA4335" fillOpacity="0.14" stroke="#EA4335" strokeWidth="1.8" />
        <path d="M3.5 6.5 12 13l8.5-6.5" stroke="#EA4335" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const BG_CONTACT_LOGOS = [
  {
    name: "Mail",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="#EA4335" strokeWidth="1.7" />
        <path d="M3.5 6.5 12 13l8.5-6.5" stroke="#EA4335" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0A66C2" />
        <path d="M7.5 10.5v6M7.5 7.6v.1M11.2 16.5v-6m0 2.1c.4-1.3 1.4-2.1 2.7-2.1 1.6 0 2.6 1.1 2.6 3v3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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
    name: "Instagram",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="#DD2A7B" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="4.2" stroke="#F58529" strokeWidth="1.9" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="#8134AF" />
      </svg>
    ),
  },
  {
    name: "Send",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M21.5 3.5 10.5 14.5M21.5 3.5 14.5 21l-4-6.5L3 10.5 21.5 3.5Z" stroke="#3B82F6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "AtSign",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="4" stroke="#10B981" strokeWidth="1.8" />
        <path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.7 7.3" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Message",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8Z" stroke="#F59E0B" strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="8.8" cy="9.5" r="1" fill="#F59E0B" />
        <circle cx="12" cy="9.5" r="1" fill="#F59E0B" />
        <circle cx="15.2" cy="9.5" r="1" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    name: "Connect",
    svg: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="12" r="2.5" stroke="#8B5CF6" strokeWidth="1.7" />
        <circle cx="18" cy="6.5" r="2.5" stroke="#8B5CF6" strokeWidth="1.7" />
        <circle cx="18" cy="17.5" r="2.5" stroke="#8B5CF6" strokeWidth="1.7" />
        <path d="M8.3 10.9 15.7 7.6M8.3 13.1l7.4 3.3" stroke="#8B5CF6" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
];

const BG_ROW_OFFSETS = [0, 3, 5, 2];

function ContactLogoRows() {
  return BG_ROW_OFFSETS.map((offset, rIdx) => {
    const ordered = [
      ...BG_CONTACT_LOGOS.slice(offset),
      ...BG_CONTACT_LOGOS.slice(0, offset),
    ];
    const looped = [...ordered, ...ordered, ...ordered];

    return (
      <div
        key={rIdx}
        className={`ct-bg-row ${rIdx % 2 === 1 ? "rev" : ""}`}
      >
        <div className="ct-icon-track">
          {looped.map((item, iIdx) => (
            <span key={`${item.name}-${iIdx}`} className="ct-bg-icon">
              {item.svg}
            </span>
          ))}
        </div>
      </div>
    );
  });
}

export default function Contact() {
  const sectionRef = useRef(null);
  const rafRef = useRef(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    sectionRef.current?.classList.add("ct-active");
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width) * 2 - 1;
    const ny = (y / rect.height) * 2 - 1;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--cx", `${x.toFixed(1)}px`);
      el.style.setProperty("--cy", `${y.toFixed(1)}px`);
      el.style.setProperty("--chx", nx.toFixed(3));
      el.style.setProperty("--chy", ny.toFixed(3));
    });
  };

  const handlePointerLeave = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.classList.remove("ct-active");
    el.style.setProperty("--chx", "0");
    el.style.setProperty("--chy", "0");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameTrimmed = formData.name.trim();
    const emailTrimmed = formData.email.trim();
    const messageTrimmed = formData.message.trim();

    if (!nameTrimmed) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!messageTrimmed) {
      setStatus("error");
      setErrorMessage("Please enter a message.");
      return;
    }

    if (messageTrimmed.length > 5000) {
      setStatus("error");
      setErrorMessage("Message is too long (maximum 5000 characters).");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nameTrimmed,
          email: emailTrimmed,
          subject: formData.subject.trim(),
          message: messageTrimmed,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success !== false) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(
          data.error || "Something went wrong. Please try again."
        );
      }
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      ref={sectionRef}
      className="sec"
      id="contact"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Interactive Contact & Connectivity Logo Background */}
      <div className="ct-bg" aria-hidden="true">
        <div className="ct-emblem">
          <div className="ct-ring ct-ring-outer" />
          <div className="ct-ring ct-ring-inner" />
          <svg className="ct-center-logo" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M78 42v23a11 11 0 0 0 22 0v-5a40 40 0 1 0-16.4 32.4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="ct-bg-layer ct-bg-base">
          <ContactLogoRows />
        </div>
        <div className="ct-bg-layer ct-bg-glow">
          <ContactLogoRows />
        </div>
      </div>

      <div className="ct-content">
        <div className="ct-grid">
          {/* Left Column: Editorial Invite, Direct Email & Connectivity Icons */}
          <div className="ct-info">
            <SplitHeading
              eyebrow="Let's Build"
              lines={["Have an idea", "worth building?"]}
            />

            <p className="lead ct-lead rv" style={{ "--dl": "0.08s" }}>
              Open to internships, collaborations and interesting problems. I read every message.
            </p>

            {/* Editorial Mail Link */}
            <a
              href={PROFILE.emailUrl}
              className="mail ct-mail rv"
              id="mail"
              style={{ "--dl": "0.14s" }}
              aria-label={`Send email to ${PROFILE.email}`}
            >
              <span>{PROFILE.email}</span>
              <i>↗</i>
            </a>

            {/* Connectivity Profiles Dock */}
            <div className="ct-connect rv" style={{ "--dl": "0.18s" }}>
              <span className="sm ct-connect-label">Connect Directly</span>
              <div className="ct-socials">
                {CONNECT_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="ct-social-card"
                    style={{ "--brand": item.accent }}
                    aria-label={`${item.name} — ${item.handle}`}
                  >
                    <span className="ct-social-icon">{item.icon}</span>
                    <span className="ct-social-meta">
                      <span className="ct-social-name">{item.name}</span>
                      <span className="ct-social-handle mut">{item.handle}</span>
                    </span>
                    <span className="ct-social-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Compact Frosted Contact Form */}
          <div className="card ct-form-card rv" style={{ "--dl": "0.2s" }}>
            <div className="ct-form-head">
              <span className="tag">Send A Direct Message</span>
              <h3 className="t3" style={{ fontSize: "1.65rem", marginTop: "0.35rem" }}>
                Start a conversation
              </h3>
              <p className="mut" style={{ fontSize: "0.96rem", marginTop: "0.25rem" }}>
                Prefer a direct form? Leave your details below and I&apos;ll get back to you promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="ct-form">
              {status === "success" && (
                <div role="status" className="ct-alert ct-alert-ok">
                  ✓ Message sent successfully! I&apos;ll reply to your email soon.
                </div>
              )}

              {status === "error" && (
                <div role="alert" className="ct-alert ct-alert-err">
                  {errorMessage || "Something went wrong. Please try again."}
                </div>
              )}

              <div className="ct-row-2">
                <div>
                  <label htmlFor="contact-name" className="ct-label">
                    Name <span style={{ color: "var(--acc)" }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="ct-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="ct-label">
                    Email <span style={{ color: "var(--acc)" }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="ct-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="ct-label">
                  Subject <span style={{ fontSize: "0.68rem", color: "var(--muted)" }}>(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity, project, or question"
                  className="ct-input"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="ct-label">
                  Message <span style={{ color: "var(--acc)" }}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello Adarsh, I'd like to talk about..."
                  className="ct-textarea"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="ct-submit"
                  style={{
                    cursor: status === "submitting" ? "not-allowed" : "pointer",
                    opacity: status === "submitting" ? 0.6 : 1,
                  }}
                >
                  <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                  <span>↗</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
