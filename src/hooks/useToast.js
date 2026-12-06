import { useRef, useState } from 'react'

export default function useToast() {
  const [toasts, setToasts] = useState([])
  const counter = useRef(0)

  const show = (text, type = 'info') => {
    const id = ++counter.current
    setToasts((prev) => [...prev, { id, text, type }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000)
  }

  return { toasts, show }
}
