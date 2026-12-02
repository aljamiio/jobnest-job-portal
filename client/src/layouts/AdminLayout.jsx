
import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import AdminSidebar from '../components/dashboard/AdminSidebar'

function AdminLayout() {
    const { user } = useAuth()
    const { theme, toggleTheme } = useTheme()

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors duration-300">

            <AdminSidebar />

            <div className="lg:ml-64">

                {/* Admin Header */}
                <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-800 dark:bg-gray-900">

                    <div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            Admin Panel
                        </h1>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Welcome back, {user?.name || 'Admin'}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">

                        <button
                            onClick={toggleTheme}
                            className="rounded-lg border border-gray-200 p-2 text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? '☀️' : '🌙'}
                        </button>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                            A
                        </div>

                    </div>
                </header>

                {/* Admin Main Content */}
                <main className="p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}

export default AdminLayout
