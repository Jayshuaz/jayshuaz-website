import Link from 'next/link';

const nav = [
  { href: '/services', label: 'Services' },
  { href: '/lead-audit', label: 'Free audit' },
  { href: '/portfolio-consultation', label: 'Strategy call' },
];

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Jayshuaz home">
        <img src="/jayshuaz-logo-new.png" alt="" className="brand-logo" />
        <span>Jayshuaz Software Solutions</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
