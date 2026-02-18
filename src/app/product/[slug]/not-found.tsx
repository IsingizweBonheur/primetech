import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-4xl font-bold text-text-primary mb-4">Product Not Found</h1>
      <p className="text-text-muted mb-8">
        Sorry, the product you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 bg-primary text-white font-medium px-6 py-3 rounded-button hover:bg-primary-light transition-colors"
      >
        Browse All Products
      </Link>
    </div>
  );
}
