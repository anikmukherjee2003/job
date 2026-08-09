import { useState } from "react";
import { createJobPost } from "../api/api";
import { useNavigate } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa";

const CreatePost = () => {
  const [form, setForm] = useState({
    companyName: "",
    profile: "",
    desc: "",
    exp: "",
    jobType: "",
    techs: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { companyName, profile, desc, exp, jobType, techs } = form;

    // Validation
    if (
      !companyName.trim() ||
      !profile.trim() ||
      !desc.trim() ||
      !exp.trim() ||
      !jobType.trim() ||
      !techs.trim()
    ) {
      alert("All fields are required.");
      return;
    }

    const experience = parseInt(exp);
    if (isNaN(experience) || experience < 0) {
      alert("Experience must be a number greater than or equal to 0.");
      return;
    }

    const newJob = {
      companyName: companyName.trim(),
      profile: profile.trim(),
      desc: desc.trim(),
      exp: experience,
      jobType: jobType.trim(),
      techs: techs
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean),
    };

    await createJobPost(newJob);
    alert("Job post created successfully!");
    navigate("/employee/feed");
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl items-center justify-center px-4 pb-10 pt-24">
      <div className="w-full rounded-lg border border-slate-200 bg-white px-6 py-7 shadow-sm md:px-8">
        <div className="mb-7 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-accent">
            Employer form
          </p>
          <h2 className="text-2xl font-bold text-ink">Create Job Post</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Company Name<span className="text-red-700 font-bold">*</span>
            </label>
            <input
              type="text"
              name="companyName"
              placeholder="e.g. NovaTech Solutions"
              onChange={handleChange}
              className="h-11 w-full rounded-lg border border-slate-300 px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Job Title<span className="text-red-700 font-bold">*</span>
            </label>
            <input
              type="text"
              name="profile"
              placeholder="e.g. Frontend Developer"
              onChange={handleChange}
              className="h-11 w-full rounded-lg border border-slate-300 px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Job Description<span className="text-red-700 font-bold">*</span>
            </label>
            <textarea
              name="desc"
              rows="5"
              placeholder="Describe the job role and responsibilities"
              onChange={handleChange}
              className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Experience Required
              <span className="text-red-700 font-bold">*</span> (years)
            </label>
            <input
              type="number"
              name="exp"
              min="0"
              placeholder="e.g. 2"
              onChange={handleChange}
              className="h-11 w-full rounded-lg border border-slate-300 px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Job Type<span className="text-red-700 font-bold">*</span>
            </label>
            <select
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-slate-800 outline-none transition focus:border-brand focus:ring-2 focus:ring-sky-100"
            >
              <option value="">Select job type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Technologies<span className="text-red-700 font-bold">*</span>{" "}
              (comma separated)
            </label>
            <input
              type="text"
              name="techs"
              placeholder="e.g. React, Node.js, MongoDB"
              onChange={handleChange}
              className="h-11 w-full rounded-lg border border-slate-300 px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-sky-100"
            />
          </div>
        </div>

        <div className="mt-7 flex justify-center">
          <button
            onClick={handleSubmit}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-7 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            <FaPaperPlane size={14} />
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
