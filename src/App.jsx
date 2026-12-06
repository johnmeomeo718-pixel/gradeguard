import { useState } from 'react'
import useToast from './hooks/useToast'
import { INITIAL_TASKS } from './data/tasks'
import ToastContainer from './components/ToastContainer'
import SplashScreen from './components/SplashScreen'
import OnboardingScreen from './components/OnboardingScreen'
import LoginScreen from './components/LoginScreen'
import RegisterScreen from './components/RegisterScreen'
import DashboardScreen from './components/DashboardScreen'
import TasksScreen from './components/TasksScreen'
import AnalyticsScreen from './components/AnalyticsScreen'
import ProfileScreen from './components/ProfileScreen'
import BottomNav from './components/BottomNav'
import AddTaskModal from './components/AddTaskModal'

const MAIN_SCREENS = ['dashboard', 'tasks', 'analytics', 'profile']

export default function App() {
  const [screen, setScreen] = useState('splash')
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [userName, setUserName] = useState('Rusty')
  const [showAddTask, setShowAddTask] = useState(false)
  const { toasts, show: showToast } = useToast()

  // Shared state lives here ("lifting state up") and is passed down as props.
  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const addTask = (task) => {
    setTasks((prev) => [...prev, { ...task, id: Date.now(), done: false }])
    showToast('Task added! 📋', 'success')
  }

  const handleRegister = (name) => {
    setUserName(name.split(' ')[0])
    setScreen('dashboard')
  }

  const handleLogout = () => {
    setScreen('login')
    showToast('Logged out successfully', 'info')
  }

  const isMainScreen = MAIN_SCREENS.includes(screen)

  return (
    <div className="flex size-full items-center justify-center bg-linear-to-br from-green-50 to-gray-100 font-sans">
      <ToastContainer toasts={toasts} />

      <div
        className="relative overflow-hidden bg-white shadow-2xl"
        style={{ width: 'min(390px, 100vw)', height: 'min(844px, 100vh)', borderRadius: 'clamp(0px, 3vw, 40px)' }}
      >
        {screen === 'splash' && <SplashScreen onDone={() => setScreen('onboarding')} />}
        {screen === 'onboarding' && <OnboardingScreen onGetStarted={() => setScreen('login')} />}
        {screen === 'login' && (
          <LoginScreen onLogin={() => setScreen('dashboard')} onRegister={() => setScreen('register')} showToast={showToast} />
        )}
        {screen === 'register' && (
          <RegisterScreen onBack={() => setScreen('login')} onRegister={handleRegister} showToast={showToast} />
        )}

        {isMainScreen && (
          <div className="flex h-full flex-col bg-gray-50">
            {screen === 'dashboard' && (
              <DashboardScreen tasks={tasks} userName={userName} onNavigate={setScreen} showToast={showToast} />
            )}
            {screen === 'tasks' && (
              <TasksScreen tasks={tasks} onToggleTask={toggleTask} onNavigate={setScreen} showToast={showToast} />
            )}
            {screen === 'analytics' && <AnalyticsScreen tasks={tasks} onNavigate={setScreen} />}
            {screen === 'profile' && (
              <ProfileScreen userName={userName} onNavigate={setScreen} onLogout={handleLogout} showToast={showToast} />
            )}

            <BottomNav current={screen} onNavigate={setScreen} onAdd={() => setShowAddTask(true)} />
            {showAddTask && (
              <AddTaskModal onClose={() => setShowAddTask(false)} onAdd={addTask} showToast={showToast} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
