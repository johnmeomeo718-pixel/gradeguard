import ScreenHeader from './ScreenHeader'
import { PROFILE_MENU } from '../data/tasks'

function ProfileScreen({ userName, onNavigate, onLogout, showToast }) {
  return (
    <>
      <ScreenHeader title="Profile" onBack={() => onNavigate('dashboard')} />
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-6">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-4xl">👤</div>
          <p className="text-xl font-bold text-gray-900">{userName}</p>
          <p className="text-sm text-gray-400">student@gradeguard.edu</p>
          <button
            onClick={() => showToast('Edit profile coming soon', 'info')}
            className="mt-3 rounded-xl bg-linear-to-br from-gg-dark to-gg-green px-5 py-2 text-sm font-semibold text-white"
          >
            Edit Profile
          </button>
        </div>

        {PROFILE_MENU.map(({ icon, label }) => (
          <button
            key={label}
            onClick={() => showToast(`${label} coming soon`, 'info')}
            className="flex w-full items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm transition-transform active:scale-[0.98]"
          >
            <span className="text-xl">{icon}</span>
            <span className="flex-1 text-left text-sm font-medium text-gray-700">{label}</span>
            <span className="text-lg text-gray-300">›</span>
          </button>
        ))}

        <button
          onClick={onLogout}
          className="w-full rounded-2xl border-2 border-red-100 bg-white py-4 font-bold text-red-500 shadow-sm transition-transform active:scale-[0.98]"
        >
          Log Out
        </button>
      </div>
    </>
  )
}

export default ProfileScreen
