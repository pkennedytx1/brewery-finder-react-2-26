import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useFavorites } from '../../contexts/FavoritesContext'

export default function BreweryCard({ brewery }) {
    const { name, brewery_type, city, state } = brewery
    const { isLoggedIn } = useAuth()
    const { toggleFavorite, isFavorite } = useFavorites()
    const navigate = useNavigate()
    const favorited = isFavorite(brewery.id)

    const handleToggle = async () => {
        if (!isLoggedIn) {
            navigate('/login')
            return
        }
        try {
            await toggleFavorite(brewery)
        } catch (err) {
            alert(err.message || 'Could not update favorite')
        }
    }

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
                    onClick={handleToggle}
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
