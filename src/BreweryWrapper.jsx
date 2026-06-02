import BreweryCard from "./BreweryCard"

export default function BreweryWrapper({ isLoading: loading, error, breweryData }) {
    // loading state
    if (loading) return <h1>Loading brewery data...</h1>

    // error state
    if (error) return <h1>Error: {error}</h1>

    // empty state
    if (breweryData.length === 0) return <h1>No brewery data available</h1>

    // happy path 
    return(
        <div>
            {
                breweryData.map((brewery) => {
                    return(
                        <BreweryCard brewery={brewery} />
                    )
                })
            }
        </div>
    )
}