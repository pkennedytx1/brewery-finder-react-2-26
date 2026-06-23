import { createContext, useContext, useState } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([])

    const addFavorite = (brewery) => {
        setFavorites((prev) => {
            if (prev.some((f) => f.id === brewery.id)) return prev
            return [...prev, brewery]
        })
    }

    const removeFavorite = (breweryId) => {
        setFavorites((prev) => prev.filter((f) => f.id !== breweryId))
    }

    const isFavorite = (breweryId) =>
        favorites.some((f) => f.id === breweryId)

    const toggleFavorite = (brewery) => {
        if (isFavorite(brewery.id)) {
            removeFavorite(brewery.id)
        } else {
            addFavorite(brewery)
        }
    }

    const value = {
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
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
