const API_BASE = 'http://localhost:3001/api'

export const authService = {
    login: async (username: string, password: string) => {
        const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })

    if (!response.ok) throw new Error('Login failed')
        return response.json()
    },

    register: async (username: string, password: string) => {
        const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })

    if (!response.ok) throw new Error('Registration failed')
        return response.json()
    }
}
