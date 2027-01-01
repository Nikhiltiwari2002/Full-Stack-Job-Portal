import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, CheckCircle } from "lucide-react";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const otp = location.state?.otp || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isPasswordStrong =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/.test(
      password,
    );

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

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

    if (!isPasswordStrong || !passwordsMatch) {
      return;
    }

    setIsSubmitted(true);
  }

  if (!email || !/^\d{6}$/.test(otp)) {
    return <Navigate to="/forgot-password" replace />;
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100">
            <LockKeyhole size={28} className="text-violet-600" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Reset Your Password
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Create a new password for your account.
          </p>

          <p className="mt-3 text-sm font-medium text-slate-700">{email}</p>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                New Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your new password"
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
                Confirm New Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {confirmPassword.length > 0 && !passwordsMatch && (
                <p className="mt-2 text-sm text-red-600">
                  Passwords do not match.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!isPasswordStrong || !passwordsMatch}
              className="w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Reset Password
            </button>
          </form>
        ) : (
          <div className="text-center">
            <div
              role="status"
              className="flex items-center gap-3 rounded-lg bg-green-50 p-4 text-sm text-green-700"
            >
              <CheckCircle size={22} className="shrink-0" />
              <p>Password reset successfully.</p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/login", { replace: true })}
              className="mt-6 w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Go to Login
            </button>
          </div>
        )}

        {!isSubmitted && (
          <div className="mt-7 text-center">
            <Link
              to="/login"
              className="text-sm font-semibold text-violet-600 hover:text-violet-700"
            >
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default ResetPasswordPage;
