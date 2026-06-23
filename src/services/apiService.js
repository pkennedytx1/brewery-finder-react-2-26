const BASE_URL = "https://api.openbrewerydb.org/v1"

export const getAPIBreweries = async (params) => {
    const res = await fetch(
        `${BASE_URL}/breweries?${params}`
    )
    if (!res.ok) {
        throw new Error(`Request failed (${res.status})`)
    }
    return await res.json()
}

export const getAPIBrewery = async (obdbId) => {
    const res = await fetch(
        `${BASE_URL}/breweries/${obdbId}`
    )
    if (!res.ok) {
        throw new Error(`Request failed (${res.status})`)
    }
    return await res.json()
}