export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="/#top" className="nav-brand">
          <img src="/logo-2.svg" alt="nabenabi logo" className="nav-logo" />
          <span>nabenabi</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="/#about" className="nav-link">
            About
          </a>
          <a href="/#skills" className="nav-link">
            Skills
          </a>
          <a href="/#experience" className="nav-link">
            Experience
          </a>
          <a href="/#contact" className="nav-link">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
