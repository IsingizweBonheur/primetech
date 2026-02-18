import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-6xl font-bold text-primary mb-4">404</p>
      <h1 className="text-2xl font-bold text-text-primary mb-2">Page Not Found</h1>
      <p className="text-text-muted mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-white font-medium px-6 py-3 rounded-button hover:bg-primary-light transition-colors"
        >
          Go Home
        </Link>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 border-2 border-primary text-primary font-medium px-6 py-3 rounded-button hover:bg-primary hover:text-white transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
