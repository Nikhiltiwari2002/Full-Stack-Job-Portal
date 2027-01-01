import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function CandidateRegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isPhoneValid = /^[6-9]\d{9}$/.test(phone);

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

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !fullName.trim() ||
      !isEmailValid ||
      !isPhoneValid ||
      !isPasswordStrong ||
      passwordsDoNotMatch ||
      !confirmPassword
    ) {
      return;
    }

    navigate("/login");
  }

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Create Candidate Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Sign up to find your dream job.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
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

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Create a strong password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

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

            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

            {passwordsDoNotMatch && (
              <p className="mt-2 text-sm text-red-600">
                Passwords do not match.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-violet-600 hover:text-violet-700"
          >
            Sign In
          </Link>
        </div>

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

export default CandidateRegisterPage;
