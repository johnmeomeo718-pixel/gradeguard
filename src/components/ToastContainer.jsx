const TOAST_STYLES = {
  success: 'bg-green-600',
  error: 'bg-red-500',
  info: 'bg-gray-800',
}

function ToastContainer({ toasts }) {
  return (
    <div className="pointer-events-none fixed top-4 left-1/2 z-50 flex w-72 -translate-x-1/2 flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`rounded-xl px-4 py-3 text-center text-sm font-medium text-white shadow-lg ${TOAST_STYLES[t.type]}`}
        >
          {t.text}
        </div>
      ))}
    </div>
  )
}

export default ToastContainer
