import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";

function VerifyOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const inputRefs = useRef([]);

  const isOtpValid = /^\d{6}$/.test(otp);

  function handleOtpChange(value, index) {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = otp.split("");
    updatedOtp[index] = digit;

    const newOtp = updatedOtp.join("").slice(0, 6);
    setOtp(newOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(event, index) {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(event) {
    event.preventDefault();

    const pastedOtp = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    setOtp(pastedOtp);

    inputRefs.current[Math.min(pastedOtp.length, 5)]?.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!isOtpValid) {
      return;
    }

    navigate("/reset-password", {
      state: { email, otp },
    });
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100">
            <ShieldCheck size={28} className="text-violet-600" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Verify Your Email
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Enter the 6-digit verification code sent to your email address.
          </p>

          {email && (
            <p className="mt-2 text-sm font-semibold text-slate-700">{email}</p>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6 flex justify-center gap-2 sm:gap-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={otp[index] || ""}
                onChange={(event) => handleOtpChange(event.target.value, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                onPaste={index === 0 ? handlePaste : undefined}
                aria-label={`OTP digit ${index + 1}`}
                className="h-12 w-11 rounded-lg border border-slate-300 text-center text-xl font-bold text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 sm:h-14 sm:w-12"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={!isOtpValid}
            className="w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Verify OTP
          </button>
        </form>

        <div className="mt-7 text-center">
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 transition hover:text-violet-700"
          >
            <ArrowLeft size={16} />
            Change Email Address
          </Link>
        </div>
      </div>
    </section>
  );
}

export default VerifyOtpPage;
