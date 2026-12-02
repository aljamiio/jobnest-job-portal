
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

function AdminSidebar() {
    const { logout } = useAuth()
    const { theme } = useTheme()
    const navigate = useNavigate()

    const menuItems = [
        {
            name: 'Dashboard',
            path: '/admin/dashboard',
            icon: '📊',
        },
        {
            name: 'Manage Users',
            path: '/admin/users',
            icon: '👥',
        },
        {
            name: 'Manage Jobs',
            path: '/admin/jobs',
            icon: '💼',
        },
        {
            name: 'Manage Companies',
            path: '/admin/companies',
            icon: '🏢',
        },
        {
            name: 'Applications',
            path: '/admin/applications',
            icon: '📄',
        },
        {
            name: 'Reports & Analytics',
            path: '/admin/reports',
            icon: '📈',
        },
        {
            name: 'Settings',
            path: '/admin/settings',
            icon: '⚙️',
        },
    ]

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <aside className="w-64 min-h-screen shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-5 flex flex-col">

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
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 px-2">
                Administration
            </p>

            {/* Navigation Menu */}
            <nav className="space-y-2 flex-1">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`
                        }
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="border-t border-gray-200 dark:border-gray-800 pt-5 mt-6">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950 transition-colors duration-200"
                >
                    <span className="text-lg">🚪</span>
                    <span>Logout</span>
                </button>
            </div>

        </aside>
    )
}

export default AdminSidebar
