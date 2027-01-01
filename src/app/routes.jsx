import { Routes, Route } from "react-router-dom";

import PublicLayout from "../shared/layouts/PublicLayout";

import HomePage from "../features/home/pages/HomePage";
import BrowseJobsPage from "../features/jobs/pages/BrowseJobsPage";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterSelectionPage from "../features/auth/pages/RegisterSelectionPage";
import CandidateRegisterPage from "../features/auth/pages/CandidateRegisterPage";
import RecruiterRegisterPage from "../features/auth/pages/RecruiterRegisterPage";
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage";
import VerifyOtpPage from "../features/auth/pages/VerifyOtpPage";
import ResetPasswordPage from "../features/auth/pages/ResetPasswordPage";

import ProtectedRoute from "../shared/components/ProtectedRoute";
import CandidateDashboardPage from "../features/candidates/pages/CandidateDashboardPage";

function JobDetails() {
  return <h1>Job Details Page</h1>;
}

function About() {
  return <h1>About Us Page</h1>;
}

function Contact() {
  return <h1>Contact Us Page</h1>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<BrowseJobsPage />} />
        <Route path="/jobs/:jobId" element={<JobDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterSelectionPage />} />
      <Route path="/register/candidate" element={<CandidateRegisterPage />} />
      <Route path="/register/recruiter" element={<RecruiterRegisterPage />} />

      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/verify-otp" element={<VerifyOtpPage />} />

      <Route element={<ProtectedRoute allowedRoles={["CANDIDATE"]} />}>
        <Route
          path="/candidate/dashboard"
          element={<CandidateDashboardPage />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
