
import { Routes, Route } from 'react-router-dom'
import PublicLayout from '../shared/layouts/PublicLayout'
import HomePage from '../features/home/pages/HomePage'
import BrowseJobsPage from '../features/jobs/pages/BrowseJobsPage'


function JobDetails() {
  return <h1>Job Details Page</h1>
}

function About() {
  return <h1>About Us Page</h1>
}

function Contact() {
  return <h1>Contact Us Page</h1>
}

function Login() {
  return <h1>Login Page</h1>
}

function RegisterCandidate() {
  return <h1>Candidate Registration Page</h1>
}

function RegisterRecruiter() {
  return <h1>Recruiter Registration Page</h1>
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

      <Route path="/login" element={<Login />} />
      <Route
        path="/register/candidate"
        element={<RegisterCandidate />}
      />
      <Route
        path="/register/recruiter"
        element={<RegisterRecruiter />}
      />
    </Routes>
  )
}

export default AppRoutes
