import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export default function Navbar() {
    const { user, isLoggedIn, logout } = useAuth()

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                BeerBuddy
            </Link>

            <div className="navbar-actions">
                <Link to="/favorites" className="navbar-link">
                    Favorites
                </Link>

                {isLoggedIn ? (
                    <div className="navbar-user">
                        <span className="navbar-user-name">{user.name}</span>
                        <button
                            type="button"
                            className="navbar-logout-btn"
                            onClick={logout}
                        >
                            Log out
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="navbar-login-btn">
                        Log in
                    </Link>
                )}
            </div>
        </nav>
    )
}
