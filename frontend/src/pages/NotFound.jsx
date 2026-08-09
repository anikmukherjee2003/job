import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-20 text-center">
      <h1 className="mb-4 text-7xl font-extrabold text-brand">404</h1>
      <p className="mb-2 text-2xl font-bold text-ink">Oops! Page not found.</p>
      <p className="mb-6 max-w-md leading-7 text-muted">
        This page is unavailable. Let's get you back to the homepage.
      </p>
      <Link
        to="/"
        className="rounded-lg bg-brand px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
      >
        Take Me Home
      </Link>
    </div>
  );
};

export default NotFound;
