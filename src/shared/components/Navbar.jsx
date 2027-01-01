import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

function Navbar() {
  const [showRegister, setShowRegister] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
    }`;

  function toggleRegister() {
    setShowRegister((previous) => !previous);
  }

  function closeRegister() {
    setShowRegister(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          onClick={closeRegister}
          className="text-2xl font-bold text-blue-700"
        >
          JobPortal
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/jobs" className={linkClass}>
            Browse Jobs
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            onClick={closeRegister}
            className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
          >
            Login
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={toggleRegister}
              aria-expanded={showRegister}
              className="flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Register
              <ChevronDown size={16} />
            </button>

            {showRegister && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <Link
                  to="/register/candidate"
                  onClick={closeRegister}
                  className="block rounded-lg px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  Candidate Registration
                </Link>

                <Link
                  to="/register/recruiter"
                  onClick={closeRegister}
                  className="block rounded-lg px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  Recruiter Registration
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
