export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {year} nabenabi · Gilho Lee</span>
        <div className="footer-links">
          <a
            href="https://github.com/nabenabi"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="mailto:gilho1474@icloud.com">Email</a>
          <a href="/#top">Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
