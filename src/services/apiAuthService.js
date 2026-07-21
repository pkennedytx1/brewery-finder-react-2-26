// TODO: point at your backend once auth is moved server-side
const AUTH_BASE_URL = "http://localhost:9001/api"

const TOKEN_KEY = "authToken"
const USER_KEY = "authUser"

export const getToken = () => localStorage.getItem(TOKEN_KEY)

export const getStoredAuth = () => {
    const token = getToken()
    const userJson = localStorage.getItem(USER_KEY)

    if (!token || !userJson) {
        return null
    }

    try {
        return { token, user: JSON.parse(userJson) }
    } catch {
        clearAuth()
        return null
    }
}

const setAuth = ({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const clearAuth = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
}

export const loginAPI = async ({ email, password }) => {
    const res = await fetch(`${AUTH_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    })

    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Login failed (${res.status})`)
    }

    const data = await res.json()
    setAuth(data)
    return data
}

export const signupAPI = async ({ name, email, password }) => {
    console.log('before')
    const res = await fetch(`${AUTH_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    })
    console.log('after')

    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Sign up failed (${res.status})`)
    }

    const data = await res.json()
    setAuth(data)
    return data
}
