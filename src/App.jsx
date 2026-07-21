import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import { BrewerySearchWrapper } from './components/BreweryCard/BrewerySearchWrapper'
import BreweryDetails from './components/BreweryDetails/BreweryDetails'
import FavoritesList from './components/Favorites/FavoritesList'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'
import { FavoritesProvider } from './contexts/FavoritesContext'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <div className="app">
          <Navbar />
          <main id="center">
            <Routes>
              <Route path="/" element={<BrewerySearchWrapper />} />
              <Route path="/favorites" element={<FavoritesList />} />
              <Route path="/brewery/:obdb_id" element={<BreweryDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </main>
        </div>
      </FavoritesProvider>
    </AuthProvider>
  )
}

export default App
