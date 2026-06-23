import { Link } from 'react-router-dom'
import { useFavorites } from '../../contexts/FavoritesContext'

export default function BreweryCard({ brewery }) {
    const { name, brewery_type, city, state } = brewery
    const { toggleFavorite, isFavorite } = useFavorites()
    const favorited = isFavorite(brewery.id)

    return (
        <article className="brewery-card">
            <div className="brewery-card-header">
                <h2>
                    <Link to={`/brewery/${brewery.id}`} className="brewery-card-link">
                        {name}
                    </Link>
                </h2>
                <button
                    type="button"
                    className={`favorite-btn${favorited ? ' favorited' : ''}`}
                    onClick={() => toggleFavorite(brewery)}
                    aria-label={
                        favorited ? 'Remove from favorites' : 'Add to favorites'
                    }
                >
                    ♥
                </button>
            </div>
            <p>
                {[brewery_type, city, state].filter(Boolean).join(' · ')}
            </p>
        </article>
    )
}
