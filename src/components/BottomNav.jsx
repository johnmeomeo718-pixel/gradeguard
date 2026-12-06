import { Fragment } from 'react'
import { NAV_ITEMS } from '../data/tasks'

function BottomNav({ current, onNavigate, onAdd }) {
  return (
    <div className="border-t border-gray-100 bg-white px-4 pt-2 pb-5 shadow-lg">
      <div className="flex items-center justify-around">
        {NAV_ITEMS.map(({ label, icon, screen }, index) => (
          <Fragment key={screen}>
            {/* floating add button sits between the 2nd and 3rd tabs */}
            {index === 2 && (
              <button
                onClick={onAdd}
                className="-mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-gg-dark to-gg-green text-2xl text-white shadow-xl transition-transform active:scale-95"
              >
                +
              </button>
            )}
            <button
              onClick={() => onNavigate(screen)}
              className="flex flex-col items-center gap-1 px-3 transition-transform active:scale-95"
            >
              <span className="text-2xl">{icon}</span>
              <span className={`text-xs font-medium ${current === screen ? 'text-gg-green' : 'text-gray-400'}`}>
                {label}
              </span>
            </button>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

export default BottomNav
