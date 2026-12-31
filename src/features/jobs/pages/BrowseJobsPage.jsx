import { useSearchParams } from 'react-router-dom'

function BrowseJobsPage() {
  const [searchParams] = useSearchParams()

  const keyword = searchParams.get('keyword') ?? ''
  const location = searchParams.get('location') ?? ''

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Browse Jobs
        </h1>

        <p className="mt-3 text-slate-500">
          Find your next career opportunity.
        </p>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-800">
            Your Search Criteria
          </h2>

          <p className="mt-4 text-slate-600">
            Keyword: {keyword || 'All Jobs'}
          </p>

          <p className="mt-2 text-slate-600">
            Location: {location || 'All Locations'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default BrowseJobsPage