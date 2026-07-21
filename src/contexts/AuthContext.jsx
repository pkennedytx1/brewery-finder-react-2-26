import { createContext, useContext, useState } from 'react'
import {
    clearAuth,
    getStoredAuth,
    loginAPI,
    signupAPI,
} from '../services/apiAuthService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => getStoredAuth()?.user ?? null)

    const login = async ({ email, password }) => {
        const data = await loginAPI({ email, password })
        setUser(data.user)
    }

    const signup = async ({ name, email, password }) => {
        const data = await signupAPI({ name, email, password })
        setUser(data.user)
    }

    const logout = () => {
        clearAuth()
        setUser(null)
    }

    const value = {
        user,
        isLoggedIn: !!user,
        login,
        signup,
        logout,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider')
    }
    return context
}
