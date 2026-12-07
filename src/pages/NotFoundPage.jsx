import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-shell grid min-h-[65vh] place-items-center py-16 text-center">
      <div>
        <p className="text-sm font-bold tracking-[0.2em] text-brand-600">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
          This page wandered off
        </h1>
        <p className="mt-3 text-sm text-muted">
          The page you’re looking for doesn’t exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Back to discovery
        </Link>
      </div>
    </section>
  );
}
