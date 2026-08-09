import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "/logo.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`z-50 fixed top-0 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur"
          : "border-transparent bg-white/85 backdrop-blur"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <img src={logo} alt="Logo" className="w-9 h-9 shrink-0" />
          <span
            className="text-sm md:text-lg font-bold hidden sm:block text-brand-dark leading-tight truncate"
          >
            Online Recruitment Management System
          </span>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/employee/feed"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-brand transition-colors"
          >
            <span className="hidden sm:inline">Job </span>Feed
          </Link>
          <Link
            to="/employer/create-job-post"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-dark transition-colors"
          >
            Create Job
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
