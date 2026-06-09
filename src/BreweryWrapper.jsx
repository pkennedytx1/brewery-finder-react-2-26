import BreweryCard from "./BreweryCard"

export default function BreweryWrapper({ isLoading: loading, breweryData }) {
    // loading state
    if (loading) return <h1>Loading brewery data...</h1>

    // empty state
    if (breweryData.length === 0) return <p>No breweries found. Try different filters.</p>

    // happy path
    return (
        <div className="brewery-list">
            {breweryData.map((brewery) => (
                <BreweryCard key={brewery.id} brewery={brewery} />
            ))}
        </div>
    )
}