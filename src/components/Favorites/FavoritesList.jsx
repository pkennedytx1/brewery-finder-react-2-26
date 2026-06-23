import { useEffect, useRef, useState } from 'react'
import BreweryCard from '../BreweryCard/BreweryCard'
import { useFavorites } from '../../contexts/FavoritesContext'

export default function FavoritesList() {
    const { favorites } = useFavorites()
    const [isOpen, setIsOpen] = useState(false)
    const prevCountRef = useRef(favorites.length)

    useEffect(() => {
        if (prevCountRef.current === 0 && favorites.length > 0) {
            setIsOpen(true)
        }
        prevCountRef.current = favorites.length
    }, [favorites.length])

    const count = favorites.length

    return (
        <section className="favorites-panel">
            <button
                type="button"
                className="favorites-toggle"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
            >
                <span className="favorites-toggle-label">
                    <span className="favorites-toggle-icon" aria-hidden="true">
                        ♥
                    </span>
                    Your Favorites
                    {count > 0 && (
                        <span className="favorites-count">{count}</span>
                    )}
                </span>
                <span className="favorites-chevron" aria-hidden="true">
                    {isOpen ? '▾' : '▸'}
                </span>
            </button>

            {isOpen && (
                <div className="favorites-panel-body">
                    {count === 0 ? (
                        <p className="favorites-empty">
                            No favorites yet. Search for breweries and click the
                            heart!
                        </p>
                    ) : (
                        <div className="brewery-list favorites-list">
                            {favorites.map((brewery) => (
                                <BreweryCard key={brewery.id} brewery={brewery} />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </section>
    )
}
