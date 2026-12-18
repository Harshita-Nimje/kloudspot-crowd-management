
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react'

import {
    loginUser,
    logoutUser,
} from '../services/authService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(
        () => sessionStorage.getItem('token')
    )

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const savedToken = sessionStorage.getItem('token')
        console.log({
            tokenExists: Boolean(token),
            tokenLength: token?.length,
        })

        if (savedToken) {
            setToken(savedToken)
        }

        setLoading(false)
    }, [])

    const login = async (email, password) => {
        const response = await loginUser(email, password)

        setToken(sessionStorage.getItem('token'))
        setUser(response?.user || null)

        return response
    }

    const logout = () => {
        logoutUser()
        setToken(null)
        setUser(null)
    }

    const value = {
        token,
        user,
        loading,
        isAuthenticated: Boolean(token),
        login,
        logout,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error(
            'useAuth must be used inside AuthProvider'
        )
    }

    return context
}
