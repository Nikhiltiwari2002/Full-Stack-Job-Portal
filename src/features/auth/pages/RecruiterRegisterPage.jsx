import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Building2, BriefcaseBusiness } from "lucide-react";

function RecruiterRegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [designation, setDesignation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isPhoneValid = /^[6-9]\d{9}$/.test(phone);

  const isWebsiteValid =
    !companyWebsite.trim() ||
    /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(:\d+)?(\/.*)?$/i.test(
      companyWebsite.trim(),
    );

  const isPasswordStrong =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/.test(
      password,
    );

  const passwordsDoNotMatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  const passwordStrength = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[@$!%*?&#]/.test(password),
  ].filter(Boolean).length;

  const strengthLabel =
    passwordStrength <= 2
      ? "Weak"
      : passwordStrength <= 4
        ? "Medium"
        : "Strong";

  const isFormValid =
    fullName.trim() &&
    isEmailValid &&
    isPhoneValid &&
    companyName.trim() &&
    designation.trim() &&
    isWebsiteValid &&
    isPasswordStrong &&
    confirmPassword.length > 0 &&
    !passwordsDoNotMatch;

  function handleSubmit(event) {
    event.preventDefault();

    if (!isFormValid) {
      return;
    }

    navigate("/login");
  }

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100">
            <Building2 size={28} className="text-violet-600" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Create Recruiter Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Register your company and start finding talented candidates.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="flex items-center gap-2 font-semibold text-slate-800">
              <BriefcaseBusiness size={18} className="text-violet-600" />
              Recruiter Information
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Full Name
              </label>

              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div>
              <label
                htmlFor="designation"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Job Designation
              </label>

              <input
                id="designation"
                type="text"
                placeholder="e.g. HR Manager"
                value={designation}
                onChange={(event) => setDesignation(event.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Work Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

            {email.length > 0 && !isEmailValid && (
              <p className="mt-2 text-sm text-red-600">
                Please enter a valid email address.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="Enter 10-digit mobile number"
              value={phone}
              onChange={(event) =>
                setPhone(event.target.value.replace(/\D/g, ""))
              }
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

            {phone.length > 0 && !isPhoneValid && (
              <p className="mt-2 text-sm text-red-600">
                Enter a valid 10-digit Indian mobile number.
              </p>
            )}
          </div>

          <div className="border-b border-slate-200 pb-3 pt-3">
            <h2 className="flex items-center gap-2 font-semibold text-slate-800">
              <Building2 size={18} className="text-violet-600" />
              Company Information
            </h2>
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Company Name
            </label>

            <input
              id="companyName"
              type="text"
              placeholder="Enter your company name"
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label
              htmlFor="companyWebsite"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Company Website
              <span className="ml-1 font-normal text-slate-400">
                (Optional)
              </span>
            </label>

            <input
              id="companyWebsite"
              type="text"
              placeholder="https://www.example.com"
              value={companyWebsite}
              onChange={(event) => setCompanyWebsite(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

            {!isWebsiteValid && (
              <p className="mt-2 text-sm text-red-600">
                Please enter a valid company website.
              </p>
            )}
          </div>

          <div className="border-b border-slate-200 pb-3 pt-3">
            <h2 className="font-semibold text-slate-800">Account Security</h2>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {password.length > 0 && (
              <div className="mt-3">
                <div className="mb-2 flex justify-between">
                  <span className="text-xs text-slate-500">
                    Password Strength
                  </span>

                  <span className="text-xs font-semibold text-violet-600">
                    {strengthLabel}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all ${
                      passwordStrength <= 2
                        ? "w-1/3 bg-red-500"
                        : passwordStrength <= 4
                          ? "w-2/3 bg-yellow-500"
                          : "w-full bg-green-500"
                    }`}
                  />
                </div>
              </div>
            )}

            {password.length > 0 && !isPasswordStrong && (
              <p className="mt-2 text-sm text-red-600">
                Use at least 8 characters, one uppercase letter, one lowercase
                letter, one number and one special character.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Confirm Password
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((previous) => !previous)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {passwordsDoNotMatch && (
              <p className="mt-2 text-sm text-red-600">
                Passwords do not match.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Create Recruiter Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-violet-600 hover:text-violet-700"
          >
            Sign In
          </Link>
        </p>

        <div className="mt-4 text-center">
          <Link
            to="/register"
            className="text-sm font-medium text-slate-500 hover:text-violet-600"
          >
            Choose a different account type
          </Link>
        </div>
      </div>
    </section>
  );
}

export default RecruiterRegisterPage;
