import './App.css'
import { Routes, Route } from 'react-router-dom'
import { BrewerySearchWrapper } from './components/BreweryCard/BrewerySearchWrapper'
import BreweryDetails from './components/BreweryDetails/BreweryDetails'
import { FavoritesProvider } from './contexts/FavoritesContext'

function App() {
  return (
    <section id="center">
      <FavoritesProvider>
        <Routes>
          <Route path="/" element={<BrewerySearchWrapper />} />
          <Route path="/brewery/:obdb_id" element={<BreweryDetails />} />
        </Routes>
      </FavoritesProvider>
    </section>
  )
}

export default App
