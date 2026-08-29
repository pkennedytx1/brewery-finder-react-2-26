import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { getToken } from '../services/apiAuthService'
import {
    addAPIFavorite,
    getAPIBrewery,
    getAPIFavorites,
    removeAPIFavorite,
} from '../services/apiService'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
    const { isLoggedIn } = useAuth()
    const [favorites, setFavorites] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const loadFavorites = useCallback(async () => {
        if (!getToken()) {
            setFavorites([])
            return
        }

        setIsLoading(true)
        setError('')
        try {
            const docs = await getAPIFavorites()
            const hydrated = await Promise.all(
                docs.map(async (doc) => {
                    try {
                        const brewery = await getAPIBrewery(doc.breweryId)
                        return {
                            ...brewery,
                            favoriteDocId: doc._id,
                        }
                    } catch {
                        // Brewery may no longer exist upstream — keep a stub so user can still unfavorite
                        return {
                            id: doc.breweryId,
                            name: `Brewery ${doc.breweryId}`,
                            favoriteDocId: doc._id,
                        }
                    }
                })
            )
            setFavorites(hydrated)
        } catch (err) {
            setError(err.message || 'Failed to load favorites')
            setFavorites([])
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        if (!isLoggedIn) return
        queueMicrotask(() => {
            void loadFavorites()
        })
    }, [isLoggedIn, loadFavorites])

    const isFavorite = (breweryId) =>
        favorites.some((f) => f.id === breweryId)

    const addFavorite = async (brewery) => {
        if (!getToken()) {
            throw new Error('Please log in to save favorites')
        }
        if (isFavorite(brewery.id)) return

        const doc = await addAPIFavorite(brewery.id)
        setFavorites((prev) => [
            ...prev,
            { ...brewery, favoriteDocId: doc._id },
        ])
    }

    const removeFavorite = async (breweryId) => {
        if (!getToken()) {
            throw new Error('Please log in to manage favorites')
        }

        const existing = favorites.find((f) => f.id === breweryId)
        if (!existing?.favoriteDocId) return

        await removeAPIFavorite(existing.favoriteDocId)
        setFavorites((prev) => prev.filter((f) => f.id !== breweryId))
    }

    const toggleFavorite = async (brewery) => {
        if (isFavorite(brewery.id)) {
            await removeFavorite(brewery.id)
        } else {
            await addFavorite(brewery)
        }
    }

    const value = {
        favorites: isLoggedIn ? favorites : [],
        isLoading: isLoggedIn ? isLoading : false,
        error: isLoggedIn ? error : '',
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
        reloadFavorites: loadFavorites,
    }

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
    const context = useContext(FavoritesContext)
    if (!context) {
        throw new Error('useFavorites must be used inside FavoritesProvider')
    }
    return context
}
