import ScreenHeader from './ScreenHeader'

function ProgressBar({ value, height = 'h-2' }) {
  return (
    <div className={`w-full rounded-full bg-gray-100 ${height}`}>
      <div
        className={`rounded-full bg-linear-to-r from-gg-green to-green-400 transition-all ${height}`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

function AnalyticsScreen({ tasks, onNavigate }) {
  const done = tasks.filter((t) => t.done).length
  const total = tasks.length
  const pct = total ? Math.round((done / total) * 100) : 0

  const bySubject = [...new Set(tasks.map((t) => t.subject))].map((subject) => {
    const items = tasks.filter((t) => t.subject === subject)
    const completed = items.filter((t) => t.done).length
    return { subject, pct: Math.round((completed / items.length) * 100) }
  })

  return (
    <>
      <ScreenHeader title="Analytics" onBack={() => onNavigate('dashboard')} />
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
          <p className="text-5xl font-extrabold text-gg-green">{pct}%</p>
          <p className="mt-1 text-sm text-gray-400">Overall completion</p>
          <div className="mt-4">
            <ProgressBar value={pct} height="h-3" />
          </div>
          <p className="mt-2 text-xs text-gray-400">
            {done} of {total} tasks done
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="mb-4 font-bold text-gray-800">By Subject</p>
          <div className="space-y-3">
            {bySubject.map(({ subject, pct: subjectPct }) => (
              <div key={subject}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-gray-700">{subject}</span>
                  <span className="text-gray-400">{subjectPct}%</span>
                </div>
                <ProgressBar value={subjectPct} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default AnalyticsScreen
