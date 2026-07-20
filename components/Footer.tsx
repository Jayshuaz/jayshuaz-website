import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img src="/jayshuaz-logo-new.png" alt="" className="footer-logo" />
        <span>JAYSHUAZ SOFTWARE SOLUTIONS</span>
      </div>
      <div className="footer-social" aria-label="Social links">
        <a href="https://instagram.com/jayshuaz" target="_blank" rel="noopener" aria-label="Instagram">
          IG
        </a>
        <a href="https://facebook.com/jayshuaz" target="_blank" rel="noopener" aria-label="Facebook">
          FB
        </a>
        <a href="https://linkedin.com/company/jayshuaz" target="_blank" rel="noopener" aria-label="LinkedIn">
          IN
        </a>
        <a href="https://x.com/jayshuaz" target="_blank" rel="noopener" aria-label="X">
          X
        </a>
      </div>
      <div className="footer-links">
        <a href="mailto:softwaresolutionsjayshuaz@gmail.com">Email</a>
        <Link href="/privacy">Privacy</Link>
        <a href="https://wa.me/254718612803" target="_blank" rel="noopener">
          WhatsApp
        </a>
      </div>
      <p className="footer-copy">© 2026 Jayshuaz Software Solutions. Built for BnB owners.</p>
    </footer>
  );
}
