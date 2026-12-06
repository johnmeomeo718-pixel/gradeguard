import { useState } from 'react'
import PrimaryButton from './PrimaryButton'

function GoalModal({ onClose, showToast }) {
  const [goal, setGoal] = useState(85)

  const handleSave = () => {
    showToast(`Goal set to ${goal}%! 🎯`, 'success')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/50" onClick={onClose}>
      <div className="w-full rounded-t-3xl bg-white p-6 pb-10" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-gray-300" />
        <h2 className="mb-1 text-xl font-bold text-gray-900">Set Your Goal</h2>
        <p className="mb-5 text-sm text-gray-400">What overall grade are you aiming for?</p>
        <div className="mb-6 flex items-center gap-4">
          <input
            type="range"
            min="50"
            max="100"
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
            className="flex-1 accent-green-600"
          />
          <span className="text-2xl font-bold text-gg-green">{goal}%</span>
        </div>
        <PrimaryButton onClick={handleSave}>Save Goal</PrimaryButton>
      </div>
    </div>
  )
}

export default GoalModal
