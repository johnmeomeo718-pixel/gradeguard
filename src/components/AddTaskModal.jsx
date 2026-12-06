import { useState } from 'react'
import PrimaryButton from './PrimaryButton'
import { SUBJECTS } from '../data/tasks'

const fieldClass =
  'w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none transition-colors focus:border-green-500'

function AddTaskModal({ onClose, onAdd, showToast }) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [due, setDue] = useState('')

  const handleAdd = () => {
    if (!title.trim()) return showToast('Please enter a task title', 'error')
    if (!subject) return showToast('Please select a subject', 'error')
    if (!due) return showToast('Please pick a due date', 'error')

    const dueLabel = new Date(due).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    onAdd({ title: title.trim(), subject, due, dueLabel, icon: '📋', color: '#7c3aed' })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/50" onClick={onClose}>
      <div className="w-full rounded-t-3xl bg-white p-6 pb-10" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-300" />
        <h2 className="mb-4 text-xl font-bold text-gray-900">Add New Task</h2>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={fieldClass}
          />
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className={fieldClass}>
            <option value="">Select subject</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className={fieldClass} />
        </div>
        <PrimaryButton onClick={handleAdd} className="mt-5">
          Add Task
        </PrimaryButton>
      </div>
    </div>
  )
}

export default AddTaskModal
