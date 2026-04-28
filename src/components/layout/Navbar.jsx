import { NavLink } from 'react-router-dom'
import { useUser } from '../../hooks/useUser'
import { clearSession } from '../../services/auth/auth'

const navItems = [
  { label: 'Home', to: '/home' },
  { label: 'Employees', to: '/employees' },
  { label: 'Attendance', to: '/attendance' },
  { label: 'Tasks', to: '/tasks' },
]

export function Navbar() {
  const { isAuthenticated, clearUser } = useUser()

  const authItems = isAuthenticated
    ? []
    : [
        { label: 'Login', to: '/login' },
        { label: 'Signup', to: '/signup' },
      ]

  const visibleItems = [...navItems, ...authItems]

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-lg font-bold text-slate-900">Employee Management</p>
          <p className="text-sm text-slate-500">Frontend UI (teaching version)</p>
        </div>

        <div className="flex items-center gap-2">
          <nav className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-100 p-1">
            {visibleItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-700 hover:bg-white/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => {
                clearSession()
                clearUser()
                window.location.href = '/login'
              }}
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              Logout
            </button>
          ) : null}
        </div>
      </div>
    </header>
  )
}
