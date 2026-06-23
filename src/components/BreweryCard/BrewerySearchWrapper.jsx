import { useState, useEffect } from 'react'
import { getAPIBreweries } from '../../services/apiService'
import BreweryWrapper from './BreweryWrapper'
import FavoritesList from '../Favorites/FavoritesList'

const EMPTY_FILTERS = {
    city: '',
    name: '',
    state: '',
    type: '',
}

const BREWERY_TYPES = [
    { value: '', label: 'Any type' },
    { value: 'micro', label: 'Micro' },
    { value: 'nano', label: 'Nano' },
    { value: 'regional', label: 'Regional' },
    { value: 'brewpub', label: 'Brewpub' },
    { value: 'large', label: 'Large' },
    { value: 'taproom', label: 'Taproom' },
]

export const BrewerySearchWrapper = () => {
    const [breweryData, setBreweryData] = useState([])
    const [filterInputs, setFilterInputs] = useState(EMPTY_FILTERS)
    const [activeFilters, setActiveFilters] = useState(EMPTY_FILTERS)
    const [hasSearched, setHasSearched] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!hasSearched) return

        const getBreweries = async () => {
            setError('')
            setIsLoading(true)

            const params = new URLSearchParams()
            if (activeFilters.city) params.set('by_city', activeFilters.city)
            if (activeFilters.name) params.set('by_name', activeFilters.name)
            if (activeFilters.state) params.set('by_state', activeFilters.state)
            if (activeFilters.type) params.set('by_type', activeFilters.type)

            try {
                const data = await getAPIBreweries(params)
                setBreweryData(data)
            } catch (err) {
                setError(err.message || 'Something went wrong')
                setBreweryData([])
            } finally {
                setIsLoading(false)
            }
        }

        getBreweries()
    }, [activeFilters, hasSearched])

    const handleInputChange = (field) => (e) => {
        setFilterInputs((prev) => ({
            ...prev,
            [field]: e.target.value,
        }))
    }

    const handleSearchSubmit = () => {
        const trimmed = {
            city: filterInputs.city.trim(),
            name: filterInputs.name.trim(),
            state: filterInputs.state.trim(),
            type: filterInputs.type,
        }

        const hasFilter = Object.values(trimmed).some((value) => value.length > 0)
        if (!hasFilter) {
            setError('Please enter at least one filter.')
            return
        }

        setError('')
        setActiveFilters(trimmed)
        setHasSearched(true)
    }

    const handleClear = () => {
        setFilterInputs(EMPTY_FILTERS)
        setActiveFilters(EMPTY_FILTERS)
        setBreweryData([])
        setError('')
        setHasSearched(false)
    }

    return (
        <>
            <form
                className="search-form"
                onSubmit={(e) => {
                    e.preventDefault()
                    handleSearchSubmit()
                }}
            >
                <div className="search-field">
                    <label htmlFor="city-search-input">City</label>
                    <input
                        id="city-search-input"
                        name="city"
                        placeholder="e.g. austin"
                        value={filterInputs.city}
                        onChange={handleInputChange('city')}
                    />
                </div>

                <div className="search-field">
                    <label htmlFor="name-search-input">Name</label>
                    <input
                        id="name-search-input"
                        name="name"
                        placeholder="e.g. live oak"
                        value={filterInputs.name}
                        onChange={handleInputChange('name')}
                    />
                </div>

                <div className="search-field">
                    <label htmlFor="state-search-input">State</label>
                    <input
                        id="state-search-input"
                        name="state"
                        placeholder="e.g. texas"
                        value={filterInputs.state}
                        onChange={handleInputChange('state')}
                    />
                </div>

                <div className="search-field">
                    <label htmlFor="type-search-input">Type</label>
                    <select
                        id="type-search-input"
                        name="type"
                        value={filterInputs.type}
                        onChange={handleInputChange('type')}
                    >
                        {BREWERY_TYPES.map(({ value, label }) => (
                            <option key={value || 'any'} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="search-actions">
                    <button type="submit">Search breweries</button>
                    <button type="button" onClick={handleClear}>
                        Clear
                    </button>
                </div>
            </form>

            {error && <p className="search-error">{error}</p>}

            {!hasSearched && !error && (
                <p className="search-prompt">Enter at least one filter and click Search.</p>
            )}

            {hasSearched && !error && (
                <section className="search-results-section">
                    <h2 className="search-results-heading">Search Results</h2>
                    <BreweryWrapper
                        isLoading={isLoading}
                        breweryData={breweryData}
                    />
                </section>
            )}

            <FavoritesList />
        </>
    )
}
