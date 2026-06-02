import { useState, useEffect } from 'react'
import BreweryWrapper from './BreweryWrapper'

export const BrewerySearchWrapper = () => {
    const [breweryData, setBreweryData] = useState([])
    const [citySearchInput, setCitySearchInput] = useState('')
    const [citySearch, setCitySearch] = useState('')
    const [nameSearchInput, setNameSearchInput] = useState('')
    const [nameSearch, setNameSearch] = useState('')
    const [loading, isLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        setError('')
        isLoading(true)
        const getBreweries = async () => {
            const baseUrl = 'https://api.openbrewerydb.org/v1/breweries'
            let searchUrl = baseUrl
            if (citySearch.length > 0) {
                searchUrl = searchUrl + '?by_city=' + citySearch
            }
            if (nameSearch.length > 0) {
                if (citySearch.length > 0) {
                    searchUrl = searchUrl + '&by_name=' + nameSearch
                } else {
                    searchUrl = searchUrl + '?by_name=' + nameSearch
                }
            }
            console.log('searchUrl', searchUrl)
            try {
                const res = await fetch(searchUrl)
                const data = await res.json()
                setBreweryData(data)
            } catch(err) {
                setError(err)
            } finally {
                isLoading(false)
            }
        }
        getBreweries()
    }, [citySearch, nameSearch])

    const handleSearchSubmit = () => {
        setCitySearch(citySearchInput)
        setNameSearch(nameSearchInput)
    }

    return(
        <>
            <label htmlFor='city'>Search by City</label>
            <input
                name='city'
                id='city-search-input'
                onChange={(e) => setCitySearchInput(e.target.value)}
                value={citySearchInput}
            />
            <label htmlFor='name'>Search by Name</label>
            <input
                name='name'
                id='name-search-input'
                onChange={(e) => setNameSearchInput(e.target.value)}
                value={nameSearchInput}
            />
            <button onClick={() => handleSearchSubmit()}>Search breweries</button>
            <BreweryWrapper
                isLoading={loading}
                error={error}
                breweryData={breweryData}
            />
        </>
    )
}