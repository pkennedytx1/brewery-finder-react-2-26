import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                BeerBuddy
            </Link>
            <Link to="/favorites" className="navbar-link">
                Favorites
            </Link>
        </nav>
    )
}
