import { useState } from 'react'

// Controlled input. If `secret` is true, shows a toggle to reveal the text.
function FormInput({ icon, type = 'text', placeholder, value, onChange, secret = false }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="flex items-center gap-3 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 transition-colors focus-within:border-green-500">
      <span className="text-lg">{icon}</span>
      <input
        type={secret && !visible ? 'password' : type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent py-3.5 text-sm text-gray-800 outline-none placeholder-gray-400"
      />
      {secret && (
        <button type="button" onClick={() => setVisible(!visible)} className="text-lg text-gray-400">
          {visible ? '👁️' : '🙈'}
        </button>
      )}
    </div>
  )
}

export default FormInput
