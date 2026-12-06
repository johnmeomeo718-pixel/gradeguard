import { useState } from 'react'
import TaskCard from './TaskCard'
import ProgressRing from './ProgressRing'
import GoalModal from './GoalModal'
import BrandName from './BrandName'
import { OVERVIEW_ITEMS } from '../data/tasks'

function DashboardScreen({ tasks, userName, onNavigate, showToast }) {
  const [showGoal, setShowGoal] = useState(false)
  const [notifCount, setNotifCount] = useState(2)

  const done = tasks.filter((t) => t.done).length
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0
  const upcoming = tasks.filter((t) => !t.done).slice(0, 3)

  return (
    <>
      <div className="bg-white px-5 pt-10 pb-4 shadow-sm">
        <div className="flex items-center justify-between">
          <button onClick={() => showToast('Menu coming soon', 'info')} className="p-1 text-2xl text-gray-700">
            ☰
          </button>
          <div className="text-center">
            <BrandName />
            <p className="text-xs text-gray-400">Stay Organized. Stay Ahead!</p>
          </div>
          <button
            className="relative p-1 text-2xl"
            onClick={() => {
              setNotifCount(0)
              showToast('No new notifications', 'info')
            }}
          >
            🔔
            {notifCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[9px] font-bold text-white">
                {notifCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-100 text-3xl">👤</div>
          <div>
            <p className="text-lg font-bold text-gray-900">Hello, {userName}!</p>
            <p className="text-sm text-gray-400">Keep doing! You&apos;re doing great.</p>
          </div>
        </div>

        <div className="rounded-2xl bg-linear-to-br from-sky-100 to-green-100 p-4 shadow-sm">
          <p className="mb-3 font-bold text-gray-700">Your Progress</p>
          <div className="flex items-center gap-4">
            <ProgressRing progress={progress} />
            <div className="flex-1">
              <p className="text-sm font-bold text-gray-800">
                {progress === 0 ? 'Just getting started!' : progress < 50 ? 'Keep it up!' : 'Great progress!'}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {progress === 0
                  ? 'Keep going and make progress every day.'
                  : `${done} of ${tasks.length} tasks completed.`}
              </p>
              <button
                onClick={() => setShowGoal(true)}
                className="mt-2 rounded-lg bg-gg-dark px-4 py-1.5 text-xs font-bold text-white shadow transition-transform active:scale-95"
              >
                Set your goal
              </button>
            </div>
            <div className="text-4xl">🏔️</div>
          </div>
        </div>

        <div>
          <p className="mb-3 font-bold text-gray-800">Overview</p>
          <div className="grid grid-cols-4 gap-3">
            {OVERVIEW_ITEMS.map(({ label, icon, screen }) => (
              <button
                key={label}
                onClick={() => onNavigate(screen)}
                className="flex flex-col items-center gap-2 rounded-2xl bg-white py-3 shadow-sm transition-transform active:scale-95"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-2xl">{icon}</div>
                <span className="text-xs font-medium text-gray-600">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="font-bold text-gray-800">Upcoming</p>
            <button onClick={() => onNavigate('tasks')} className="text-sm font-semibold text-gg-green">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {upcoming.length === 0 && (
              <div className="rounded-2xl bg-white p-6 text-center text-sm text-gray-400">All tasks completed! 🎉</div>
            )}
            {upcoming.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      </div>

      {showGoal && <GoalModal onClose={() => setShowGoal(false)} showToast={showToast} />}
    </>
  )
}

export default DashboardScreen
