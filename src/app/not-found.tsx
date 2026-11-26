import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-background text-text-primary flex items-center justify-center px-6">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold text-accent">404</h1>
        <h2 className="text-2xl font-semibold text-text-primary">Page Not Found</h2>
        <p className="text-text-secondary">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 mt-6 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors min-h-[44px]"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
