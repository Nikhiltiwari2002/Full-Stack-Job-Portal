import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, Megaphone } from "lucide-react";

function HeroSection() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    const query = params.toString();

    navigate(query ? `/jobs?${query}` : "/jobs");
  }

  return (
    <section className="relative isolate overflow-hidden bg-white px-6 pb-24 pt-16">
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-purple-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-violet-100/70 blur-3xl" />

      <Megaphone className="absolute left-8 top-32 hidden h-12 w-12 -rotate-12 text-violet-500 md:block" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
          Find Your{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            Dream Job
          </span>{" "}
          Today
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-500 md:text-lg">
          Discover thousands of job opportunities from top companies around the
          world. Start your career journey with the right opportunity.
        </p>

        <form
          onSubmit={handleSearch}
          className="mx-auto mt-12 flex max-w-5xl flex-col gap-3 rounded-3xl bg-slate-50 p-3 shadow-lg shadow-purple-100/50 md:flex-row md:items-center md:rounded-full"
        >
          <button
            type="submit"
            className="shrink-0 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:shadow-lg"
          >
            Find Your Jobs
          </button>

          <div className="flex flex-1 items-center gap-3 px-4 py-3">
            <Search className="h-6 w-6 shrink-0 text-violet-600" />

            <input
              type="text"
              placeholder="Job title, keyword, or company"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="hidden h-10 w-px bg-slate-200 md:block" />

          <div className="flex flex-1 items-center gap-3 px-4 py-3">
            <MapPin className="h-6 w-6 shrink-0 text-violet-600" />

            <input
              type="text"
              placeholder="Country or city"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-600">
            Are you an employer looking to hire talented candidates?
          </p>

          <Link
            to="/register/recruiter"
            className="mt-3 inline-flex rounded-lg border border-violet-600 px-6 py-3 text-sm font-semibold text-violet-600 transition hover:bg-violet-600 hover:text-white"
          >
            Register as a Recruiter
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-64 left-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-violet-200 md:h-[560px] md:w-[560px]" />

      <div className="pointer-events-none absolute -bottom-72 left-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-violet-200 md:h-[560px] md:w-[560px]" />
    </section>
  );
}

export default HeroSection;
