function PrimaryButton({ children, onClick, disabled = false, className = '' }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-2xl bg-linear-to-br from-gg-dark to-gg-green py-4 font-bold text-white shadow-lg transition-all active:scale-95 disabled:opacity-70 ${className}`}
    >
      {children}
    </button>
  )
}

export default PrimaryButton
