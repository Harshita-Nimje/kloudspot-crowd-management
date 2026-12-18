
import api from './api'

export const loginUser = async (email, password) => {
    try {
        const response = await api.post('/api/auth/login', {
            email,
            password,
        })

        const data = response.data

        // Support common JWT response formats
        const token =
            typeof data === 'string'
                ? data
                : data?.token ||
                data?.accessToken ||
                data?.jwt

        if (!token) {
            throw new Error('Authentication token not found in response')
        }

        sessionStorage.setItem('token', token)

        return data
    } catch (error) {
        throw new Error(
            error.response?.data?.errorMessage ||
            error.response?.data?.message ||
            error.message ||
            'Login failed. Please try again.'
        )
    }
}

export const logoutUser = () => {
    sessionStorage.removeItem('token')
}
