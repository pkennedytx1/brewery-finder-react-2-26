import { getToken } from './apiAuthService'

const API_BASE_URL = 'http://localhost:9002/api'

const authHeaders = () => {
    const token = getToken()
    return token ? { Authorization: `Bearer ${token}` } : {}
}

export const getAPIBreweries = async (params) => {
    const res = await fetch(`${API_BASE_URL}/breweries?${params}`)
    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Request failed (${res.status})`)
    }
    return await res.json()
}

export const getAPIBrewery = async (obdbId) => {
    const res = await fetch(`${API_BASE_URL}/breweries/${obdbId}`)
    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Request failed (${res.status})`)
    }
    return await res.json()
}

export const getAPIFavorites = async () => {
    const res = await fetch(`${API_BASE_URL}/favorites/me`, {
        headers: {
            ...authHeaders(),
        },
    })
    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Failed to load favorites (${res.status})`)
    }
    return await res.json()
}

export const addAPIFavorite = async (breweryId) => {
    const res = await fetch(`${API_BASE_URL}/favorites`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...authHeaders(),
        },
        body: JSON.stringify({ breweryId }),
    })
    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Failed to save favorite (${res.status})`)
    }
    return await res.json()
}

export const removeAPIFavorite = async (favoriteDocId) => {
    const res = await fetch(`${API_BASE_URL}/favorites/${favoriteDocId}`, {
        method: 'DELETE',
        headers: {
            ...authHeaders(),
        },
    })
    if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || `Failed to remove favorite (${res.status})`)
    }
    return await res.json()
}
