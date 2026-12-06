// Static data used to render UI with .map()

export const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Database Project',
    subject: 'Programming',
    due: '2026-09-11',
    dueLabel: 'Tomorrow',
    icon: '📋',
    color: '#7c3aed',
    done: false,
  },
  {
    id: 2,
    title: 'Problem Set',
    subject: 'Math Quiz',
    due: '2026-08-11',
    dueLabel: 'August 11, 2026',
    icon: '📝',
    color: '#16a34a',
    done: false,
  },
  {
    id: 3,
    title: 'Essay',
    subject: 'English',
    due: '2026-09-01',
    dueLabel: 'September 1, 2026',
    icon: '📚',
    color: '#d97706',
    done: false,
  },
]

export const SUBJECTS = ['Programming', 'Mathematics', 'English', 'Science', 'History', 'Math Quiz']

export const TASK_FILTERS = ['all', 'pending', 'done']

export const OVERVIEW_ITEMS = [
  { label: 'Tasks', icon: '✅', screen: 'tasks' },
  { label: 'Calendar', icon: '📅', screen: 'tasks' },
  { label: 'Subjects', icon: '📖', screen: 'analytics' },
  { label: 'Grades', icon: '📊', screen: 'analytics' },
]

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: '🏠', screen: 'dashboard' },
  { label: 'Tasks', icon: '✅', screen: 'tasks' },
  { label: 'Analytics', icon: '📈', screen: 'analytics' },
  { label: 'Profile', icon: '👤', screen: 'profile' },
]

export const PROFILE_MENU = [
  { icon: '🔔', label: 'Notifications' },
  { icon: '🔒', label: 'Privacy & Security' },
  { icon: '🎨', label: 'Appearance' },
  { icon: '❓', label: 'Help & Support' },
  { icon: 'ℹ️', label: 'About GradeGuard' },
]

export const ONBOARDING_ICONS = [
  { icon: '📅', position: 'top-2 left-4', duration: '2s' },
  { icon: '💡', position: 'top-0 right-6', duration: '2.2s' },
  { icon: '⏰', position: 'top-28 left-0', duration: '1.8s' },
  { icon: '📈', position: 'bottom-2 right-2', duration: '2.4s' },
]
