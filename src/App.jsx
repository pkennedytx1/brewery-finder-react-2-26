import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import { BrewerySearchWrapper } from './components/BreweryCard/BrewerySearchWrapper'
import BreweryDetails from './components/BreweryDetails/BreweryDetails'
import FavoritesList from './components/Favorites/FavoritesList'
import { FavoritesProvider } from './contexts/FavoritesContext'

function App() {
  return (
    <FavoritesProvider>
      <div className="app">
        <Navbar />
        <main id="center">
          <Routes>
            <Route path="/" element={<BrewerySearchWrapper />} />
            <Route path="/favorites" element={<FavoritesList />} />
            <Route path="/brewery/:obdb_id" element={<BreweryDetails />} />
          </Routes>
        </main>
      </div>
    </FavoritesProvider>
  )
}

export default App
