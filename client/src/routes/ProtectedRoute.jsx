
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ allowedRoles }) {
    const { user, isAuthenticated } = useAuth()

    // Redirect unauthenticated users
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    // Check user role
    if (allowedRoles && !allowedRoles.includes(user?.role)) {

        // Redirect user to their own dashboard
        switch (user?.role) {
            case 'candidate':
                return <Navigate to="/candidate/dashboard" replace />

            case 'employer':
                return <Navigate to="/employer/dashboard" replace />

            case 'admin':
                return <Navigate to="/admin/dashboard" replace />

            default:
                return <Navigate to="/login" replace />
        }
    }

    return <Outlet />
}

export default ProtectedRoute
