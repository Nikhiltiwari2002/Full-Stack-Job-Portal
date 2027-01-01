import { Link } from "react-router-dom";
import { UserRound, Building2 } from "lucide-react";

function RegisterSelectionPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Create Your Account
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Choose your account type to get started.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Link
            to="/register/candidate"
            className="rounded-xl border border-slate-200 p-6 text-center transition hover:border-violet-500 hover:bg-violet-50"
          >
            <UserRound className="mx-auto mb-4 h-10 w-10 text-violet-600" />

            <h2 className="text-lg font-bold text-slate-900">Candidate</h2>

            <p className="mt-2 text-sm text-slate-500">
              Create your profile, explore opportunities and apply for jobs.
            </p>

            <span className="mt-5 inline-block text-sm font-semibold text-violet-600">
              Register as Candidate →
            </span>
          </Link>

          <Link
            to="/register/recruiter"
            className="rounded-xl border border-slate-200 p-6 text-center transition hover:border-violet-500 hover:bg-violet-50"
          >
            <Building2 className="mx-auto mb-4 h-10 w-10 text-violet-600" />

            <h2 className="text-lg font-bold text-slate-900">Recruiter</h2>

            <p className="mt-2 text-sm text-slate-500">
              Create your company profile and find talented candidates.
            </p>

            <span className="mt-5 inline-block text-sm font-semibold text-violet-600">
              Register as Recruiter →
            </span>
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-violet-600 hover:text-violet-700"
          >
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
}

export default RegisterSelectionPage;
