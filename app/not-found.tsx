import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-hero narrow not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page may have moved during the platform migration.</p>
      <Link href="/" className="primary-button">
        Back home
      </Link>
    </section>
  );
}
