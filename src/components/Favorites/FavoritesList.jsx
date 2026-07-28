import { Link } from 'react-router-dom'
import BreweryCard from '../BreweryCard/BreweryCard'
import { useAuth } from '../../contexts/AuthContext'
import { useFavorites } from '../../contexts/FavoritesContext'

export default function FavoritesList() {
    const { isLoggedIn } = useAuth()
    const { favorites, isLoading, error } = useFavorites()

    if (!isLoggedIn) {
        return (
            <section className="favorites-page">
                <h1>Your Favorites</h1>
                <p className="favorites-empty">
                    <Link to="/login">Log in</Link> to see and save favorites.
                </p>
            </section>
        )
    }

    return (
        <section className="favorites-page">
            <h1>Your Favorites</h1>
            {isLoading ? (
                <p className="favorites-empty">Loading favorites...</p>
            ) : error ? (
                <p className="search-error">{error}</p>
            ) : favorites.length === 0 ? (
                <p className="favorites-empty">
                    No favorites yet. Search for breweries and click the heart!
                </p>
            ) : (
                <div className="brewery-list">
                    {favorites.map((brewery) => (
                        <BreweryCard key={brewery.id} brewery={brewery} />
                    ))}
                </div>
            )}
        </section>
    )
}
