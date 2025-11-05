import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { authService } from '../services/auth'

interface User {
    id: string
    username: string
}

interface AuthContextType {
    user: User | null
    login: (username: string, password: string) => Promise<void>
    register: (username: string, password: string) => Promise<void>
    logout: () => void
    loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
        // TODO: Verify token with API
        // For now, just assume valid
        setUser({ id: '1', username: 'user' })
        }
        setLoading(false)
    }, [])

    const login = async (username: string, password: string) => {
        const response = await authService.login(username, password)
        const user = { id: response.user.id, username: response.user.username }
        setUser(user)
        localStorage.setItem('token', response.token)
    }

    const register = async (username: string, password: string) => {
        const { token } = await authService.register(username, password)
        const user = { id: '1', username }
        setUser(user)
        localStorage.setItem('token', token)
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('token')
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}
