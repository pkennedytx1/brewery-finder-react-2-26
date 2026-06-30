import BreweryCard from '../BreweryCard/BreweryCard'
import { useFavorites } from '../../contexts/FavoritesContext'

export default function FavoritesList() {
    const { favorites } = useFavorites()

    return (
        <section className="favorites-page">
            <h1>Your Favorites</h1>
            {favorites.length === 0 ? (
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
