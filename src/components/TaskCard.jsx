function dueColor(task) {
  if (task.done) return '#9ca3af'
  if (task.dueLabel === 'Tomorrow') return '#ef4444'
  if (task.dueLabel.includes('August')) return '#d97706'
  return '#6b7280'
}

// Reusable card. Pass `onToggle` to show the checkbox (Tasks screen).
function TaskCard({ task, onToggle }) {
  const { title, subject, dueLabel, icon, color, done } = task

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition-opacity ${done ? 'opacity-60' : ''}`}
    >
      {onToggle && (
        <button
          onClick={onToggle}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
            done ? 'border-green-500 bg-green-500' : 'border-gray-300'
          }`}
        >
          {done && <span className="text-xs text-white">✓</span>}
        </button>
      )}
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl"
        style={{ background: color + '20' }}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-semibold ${done ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
          {title}
        </p>
        <p className="text-xs text-gray-400">{subject}</p>
      </div>
      <span className="shrink-0 text-xs font-semibold" style={{ color: dueColor(task) }}>
        {dueLabel}
      </span>
    </div>
  )
}

export default TaskCard
