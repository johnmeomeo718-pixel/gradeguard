function ScreenHeader({ title, onBack, children }) {
  return (
    <div className="bg-white px-5 pt-10 pb-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-xl text-gray-600">
          ←
        </button>
        <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      </div>
      {children}
    </div>
  )
}

export default ScreenHeader
