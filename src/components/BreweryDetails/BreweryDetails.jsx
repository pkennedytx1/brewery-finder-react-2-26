import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getAPIBrewery } from '../../services/apiService'
import { useAuth } from '../../contexts/AuthContext'
import { useFavorites } from '../../contexts/FavoritesContext'

export default function BreweryDetails() {
    const { obdb_id } = useParams()
    const navigate = useNavigate()
    const { isLoggedIn } = useAuth()
    const [brewery, setBrewery] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const { toggleFavorite, isFavorite } = useFavorites()

    useEffect(() => {
        const fetchBrewery = async () => {
            setError('')
            setIsLoading(true)

            try {
                const data = await getAPIBrewery(obdb_id)
                setBrewery(data)
            } catch (err) {
                setError(err.message || 'Something went wrong')
                setBrewery(null)
            } finally {
                setIsLoading(false)
            }
        }

        fetchBrewery()
    }, [obdb_id])

    if (isLoading) {
        return <p className="brewery-details-status">Loading brewery details...</p>
    }

    if (error) {
        return (
            <div className="brewery-details">
                <p className="search-error">{error}</p>
                <Link to="/" className="brewery-details-back">
                    ← Back to search
                </Link>
            </div>
        )
    }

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

    const address = [
        brewery.street,
        brewery.city,
        brewery.state,
        brewery.postal_code,
        brewery.country,
    ]
        .filter(Boolean)
        .join(', ')

    const mapQuery =
        address ||
        (brewery.latitude && brewery.longitude
            ? `${brewery.latitude},${brewery.longitude}`
            : null)

    const mapSrc = mapQuery
        ? `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`
        : null

    return (
        <article className="brewery-details">
            <Link to="/" className="brewery-details-back">
                ← Back to search
            </Link>

            <div className="brewery-details-header">
                <h1>{brewery.name}</h1>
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

            <dl className="brewery-details-list">
                {brewery.brewery_type && (
                    <>
                        <dt>Type</dt>
                        <dd>{brewery.brewery_type}</dd>
                    </>
                )}
                {address && (
                    <>
                        <dt>Address</dt>
                        <dd>{address}</dd>
                    </>
                )}
                {brewery.phone && (
                    <>
                        <dt>Phone</dt>
                        <dd>{brewery.phone}</dd>
                    </>
                )}
                {brewery.website_url && (
                    <>
                        <dt>Website</dt>
                        <dd>
                            <a
                                href={brewery.website_url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {brewery.website_url}
                            </a>
                        </dd>
                    </>
                )}
            </dl>

            {mapSrc && (
                <div className="brewery-details-map">
                    <iframe
                        title={`Map of ${brewery.name}`}
                        src={mapSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>
            )}
        </article>
    )
}
