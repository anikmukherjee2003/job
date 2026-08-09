import { useState, useEffect, useRef } from "react";
import { FaSearch, FaTrash, FaUndo } from "react-icons/fa";
import { deleteJobPost, fetchJobs, searchJobs } from "../api/api";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Remote", "Contract"];

const Feed = () => {
  const [jobs, setJobs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [jobTypeFilter, setJobTypeFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const inputRef = useRef(null);
  const jobsPerPage = 6;

  const loadJobs = async () => {
    const res = await fetchJobs();
    setJobs(res.data);
    setCurrentPage(1);
  };

  const handleSearch = async () => {
    const text = searchText.trim();

    if (text || jobTypeFilter) {
      const res = await searchJobs(text, jobTypeFilter);
      setJobs(res.data);
      setCurrentPage(1);
      return;
    }

    loadJobs();
  };

  const resetSearch = () => {
    setSearchText("");
    setJobTypeFilter("");
    loadJobs();
  };

  const handleDelete = async (job) => {
    if (!job.id) {
      alert("This job cannot be deleted because it does not have an ID.");
      return;
    }

    const confirmed = window.confirm(`Delete "${job.profile}"?`);
    if (!confirmed) return;

    await deleteJobPost(job.id);
    setJobs((prevJobs) => prevJobs.filter((item) => item.id !== job.id));
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    loadJobs();
  }, []);

  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = jobs.slice(startIndex, startIndex + jobsPerPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const renderPagination = (extraClass = "") =>
    totalPages > 1 && (
      <div
        className={`flex justify-end items-center flex-wrap gap-2 w-full max-w-6xl ${extraClass}`}
      >
        <button
          onClick={goToPrevPage}
          disabled={currentPage === 1}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-45"
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                currentPage === page
                  ? "bg-brand text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-45"
        >
          Next
        </button>
      </div>
    );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-10 pt-24">
      <div className="mb-7 w-full text-center">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-accent">
          Open roles
        </p>
        <h2 className="text-3xl font-bold text-ink">Job Posts</h2>
      </div>

      <div className="mb-8 grid w-full grid-cols-1 gap-3 md:grid-cols-[1fr_180px_auto_auto]">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search job, company, skill..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-100"
        />
        <select
          value={jobTypeFilter}
          onChange={(e) => setJobTypeFilter(e.target.value)}
          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-slate-800 outline-none transition focus:border-brand focus:ring-2 focus:ring-sky-100"
        >
          <option value="">All Types</option>
          {JOB_TYPES.map((jobType) => (
            <option key={jobType} value={jobType}>
              {jobType}
            </option>
          ))}
        </select>
        <button
          onClick={handleSearch}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          <FaSearch size={14} />
          Search
        </button>
        <button
          onClick={resetSearch}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          <FaUndo size={13} />
          Reset
        </button>
      </div>

      {renderPagination("mb-8")}

      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 gap-6">
        {currentJobs.map((job, index) => (
          <div
            key={job.id || index}
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="min-w-0">
                <h3 className="capitalize text-xl font-bold text-ink">
                  {job.profile}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand">
                  {job.companyName || "Company not specified"}
                </p>
              </div>
              <button
                onClick={() => handleDelete(job)}
                className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 text-sm font-semibold text-red-700 transition hover:border-red-200 hover:bg-red-100"
              >
                <FaTrash size={12} />
                Delete
              </button>
            </div>

            <p className="mb-4 leading-7 text-slate-600">{job.desc}</p>
            <div className="mb-5 flex flex-wrap gap-2 text-sm">
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-medium text-slate-700">
                {job.exp === 0
                  ? "No experience required"
                  : `${job.exp}+ year${job.exp > 1 ? "s" : ""}`}
              </span>
              <span className="rounded-lg bg-orange-50 px-3 py-1 font-medium text-orange-700">
                {job.jobType || "Not specified"}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(job.techs || []).map((tech, i) => (
                <span
                  key={i}
                  className="rounded-lg bg-sky-50 px-3 py-1.5 text-sm font-medium capitalize text-brand"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {renderPagination("mt-10 mb-10")}
    </div>
  );
};

export default Feed;
