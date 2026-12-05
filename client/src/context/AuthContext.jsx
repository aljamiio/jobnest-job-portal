
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    // Login user
    const login = (userData) => {
        setUser(userData)
    }

    // Register user
    const register = (userData) => {
        setUser(userData)
    }

    // Logout user
    const logout = () => {
        setUser(null)
    }

    // Check authentication
    const isAuthenticated = !!user

    // Get user role
    const role = user?.role || null

    return (
        <AuthContext.Provider
            value={{
                user,
                role,
                isAuthenticated,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
