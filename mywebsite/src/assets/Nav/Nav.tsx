import type { ReactElement } from "react";

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav(): ReactElement {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="/#top" className="nav-brand">
          <img src="/logo-2.svg" alt="nabenabi logo" className="nav-logo" />
          <span>nabenabi</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
