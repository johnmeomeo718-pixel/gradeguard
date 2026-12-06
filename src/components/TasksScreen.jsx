import { useState } from 'react'
import ScreenHeader from './ScreenHeader'
import TaskCard from './TaskCard'
import { TASK_FILTERS } from '../data/tasks'

function TasksScreen({ tasks, onToggleTask, onNavigate, showToast }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const visibleTasks = tasks.filter((task) => {
    const matchesFilter = filter === 'all' || (filter === 'done' ? task.done : !task.done)
    const q = query.trim().toLowerCase()
    const matchesSearch = !q || task.title.toLowerCase().includes(q) || task.subject.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })

  const handleToggle = (task) => {
    onToggleTask(task.id)
    if (!task.done) showToast('Task completed! 🎉', 'success')
  }

  return (
    <>
      <ScreenHeader title="My Tasks" onBack={() => onNavigate('dashboard')}>
        <input
          type="search"
          placeholder="Search tasks or subjects..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-3 w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-green-500"
        />
        <div className="mt-3 flex gap-2">
          {TASK_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${
                filter === f ? 'bg-linear-to-br from-gg-dark to-gg-green text-white shadow' : 'bg-gray-100 text-gray-500'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </ScreenHeader>

      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
        {visibleTasks.length === 0 && (
          <div className="rounded-2xl bg-white p-8 text-center text-gray-400">
            <div className="mb-2 text-4xl">🎉</div>
            <p className="text-sm">No tasks here!</p>
          </div>
        )}
        {visibleTasks.map((task) => (
          <TaskCard key={task.id} task={task} onToggle={() => handleToggle(task)} />
        ))}
      </div>
    </>
  )
}

export default TasksScreen
