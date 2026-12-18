import { PROFILE } from "../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "GitHub", href: PROFILE.github, external: true },
    { label: "LinkedIn", href: PROFILE.linkedin, external: true },
    { label: "Email", href: PROFILE.emailUrl, external: false },
  ];

  return (
    <footer className="ft">
      <div className="ft-inner">
        <div className="ft-copy">
          <p className="ft-rights">
            © <span id="yr">{currentYear}</span> {PROFILE.name}. All rights reserved.
          </p>
          <p className="ft-built mut">Built with React &amp; Tailwind CSS</p>
        </div>

        <div id="soc" className="ft-links" role="navigation" aria-label="Social and Contact links">
          {footerLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
            >
              <span>{item.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
