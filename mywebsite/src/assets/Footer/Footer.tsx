import type { ReactElement } from "react";

interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

const FOOTER_LINKS: readonly FooterLinkItem[] = [
  { label: "GitHub", href: "https://github.com/nabenabi", external: true },
  { label: "Email", href: "mailto:admin@nabenabi.com" },
  { label: "Top ↑", href: "/#top" },
];

export default function Footer(): ReactElement {
  const year: number = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {year} nabenabi · Gilho Lee</span>
        <div className="footer-links">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
