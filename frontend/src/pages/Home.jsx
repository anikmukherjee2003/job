import React from "react";
import { Link } from "react-router-dom";
import heroImage from "/assets/job-portal-hero.avif";

const Home = () => (
  <div className="max-w-6xl mx-auto grid min-h-[calc(100vh-72px)] grid-cols-1 items-center gap-10 px-5 pt-24 pb-12 md:grid-cols-[1.05fr_0.95fr] md:px-8">
    <div className="order-2 overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm md:order-1">
      <img
        src={heroImage}
        alt="Online Recruitment Management System"
        className="h-full min-h-[280px] w-full object-cover"
      />
    </div>

    <div className="order-1 text-center md:order-2 md:text-left">
      <p className="mb-3 text-sm font-bold uppercase tracking-wide text-accent">
        Recruitment portal
      </p>
      <h1 className="mb-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
        Find the Right Job <span className="text-accent">or</span>
        <br />
        Hire the Best Talent
      </h1>
      <p className="mx-auto mb-8 max-w-xl text-base leading-8 text-muted md:mx-0">
        Welcome to Online Recruitment Management System. Your one-stop solution
        for job searching and recruitment. Browse curated job listings, post
        openings, and connect with the right people.
        Designed for ease, speed, and professionalism.
      </p>
      <div className="flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
        <Link to="/employee/feed">
          <button className="w-full rounded-lg bg-brand px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-dark sm:w-auto">
            Explore Jobs
          </button>
        </Link>
        <Link to="/employer/create-job-post">
          <button className="w-full rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-accent hover:text-accent sm:w-auto">
            Post a Job
          </button>
        </Link>
      </div>
    </div>
  </div>
);

export default Home;
