import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="section-title">Page not found</h1>
      <p className="lead mb-8 mt-4">This page does not exist or has been moved.</p>
      <Link href="/" className="btn-primary">
        Back to the homepage
      </Link>
    </main>
  );
}
