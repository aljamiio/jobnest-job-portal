
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

function AdminSidebar() {
    const { logout } = useAuth()
    const { theme } = useTheme()
    const navigate = useNavigate()

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
        { name: 'Manage Users', path: '/admin/users', icon: '👥' },
        { name: 'Manage Jobs', path: '/admin/jobs', icon: '💼' },
        { name: 'Manage Companies', path: '/admin/companies', icon: '🏢' },
        { name: 'Applications', path: '/admin/applications', icon: '📄' },
        { name: 'Reports & Analytics', path: '/admin/reports', icon: '📈' },
        { name: 'Settings', path: '/admin/settings', icon: '⚙️' },
    ]

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">

            {/* Brand Logo */}
            <div className="mb-8">
                <NavLink to="/admin/dashboard">
                    <img
                        src={
                            theme === 'light'
                                ? '/jobnest-logo-light.png'
                                : '/jobnest-logo-dark.png'
                        }
                        alt="JobNest"
                        className="h-12 w-auto max-w-[200px] object-contain"
                    />
                </NavLink>
            </div>

            {/* Admin Label */}
            <p className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Administration
            </p>

            {/* Navigation Menu */}
            <nav className="flex-1 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                            }`
                        }
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-800">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50 dark:hover:bg-red-950"
                >
                    <span className="text-lg">🚪</span>
                    <span>Logout</span>
                </button>
            </div>

        </aside>
    )
}

export default AdminSidebar
