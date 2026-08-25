import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import BreweryCard from '../src/components/BreweryCard/BreweryCard.jsx'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom')
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    }
})

vi.mock('../src/contexts/AuthContext', () => ({
    useAuth: () => ({ isLoggedIn: false }),
}))

vi.mock('../src/contexts/FavoritesContext', () => ({
    useFavorites: () => ({
        toggleFavorite: vi.fn(),
        isFavorite: () => false,
    }),
}))

const brewery = {
    id: 'b58f8e',
    name: 'Jester King Brewery',
    city: 'Austin',
    state: 'Texas',
    brewery_type: 'micro',
}

function renderCard() {
    return render(
        <MemoryRouter>
            <BreweryCard brewery={brewery} />
        </MemoryRouter>
    )
}

describe('BreweryCard', () => {
    beforeEach(() => {
        mockNavigate.mockClear()
    })

    it('renders brewery name and city', () => {
        renderCard()
        expect(screen.getByText('Jester King Brewery')).toBeInTheDocument()
        expect(screen.getByText(/Austin/)).toBeInTheDocument()
    })

    it('redirects to login when favoriting while logged out', async () => {
        const user = userEvent.setup()
        renderCard()

        await user.click(
            screen.getByRole('button', { name: 'Add to favorites' })
        )

        expect(mockNavigate).toHaveBeenCalledWith('/login')
    })
})
