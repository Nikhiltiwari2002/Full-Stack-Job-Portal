import { useAuth } from "../../../context/AuthContext";

function CandidateDashboardPage() {
  const { user } = useAuth();

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Candidate Dashboard
        </h1>

        <p className="mt-3 text-slate-600">Welcome, {user?.fullName}!</p>
      </div>
    </section>
  );
}

export default CandidateDashboardPage;
