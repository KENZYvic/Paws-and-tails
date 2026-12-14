import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-7xl" aria-hidden="true">🐾</p>
      <h1 className="mt-4 text-3xl font-bold">This page does not exist</h1>
      <p className="mt-3 text-ink/80">The link may be wrong, or the page may have moved.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
      >
        Go to the home page
      </Link>
    </div>
  );
}
