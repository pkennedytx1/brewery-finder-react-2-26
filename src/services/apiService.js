const BREWERY_BASE_URL = "https://api.openbrewerydb.org/v1"
// TODO: point at your backend once brewery data is moved server-side

export const getAPIBreweries = async (params) => {
    const res = await fetch(
        `${BREWERY_BASE_URL}/breweries?${params}`
    )
    if (!res.ok) {
        throw new Error(`Request failed (${res.status})`)
    }
    return await res.json()
}

export const getAPIBrewery = async (obdbId) => {
    const res = await fetch(
        `${BREWERY_BASE_URL}/breweries/${obdbId}`
    )
    if (!res.ok) {
        throw new Error(`Request failed (${res.status})`)
    }
    return await res.json()
}
