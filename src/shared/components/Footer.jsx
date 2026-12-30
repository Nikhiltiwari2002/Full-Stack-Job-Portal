
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">

        {/* Company Information */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-white">
            JobPortal
          </h2>

          <p className="max-w-sm text-sm leading-7 text-slate-400">
            Connecting talented professionals with meaningful
            career opportunities. Find your next opportunity
            with JobPortal.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>

            <li>
              <Link to="/jobs" className="hover:text-white">
                Browse Jobs
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Contact Us
          </h3>

          <ul className="space-y-3 text-sm text-slate-400">
            <li>Email: nikhiltiwarigt@gmail.com</li>
            <li>Phone: +91 8815 610027</li>
            <li>India</li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-slate-700 px-6 py-5 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} JobPortal. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer
