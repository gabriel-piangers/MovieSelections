import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HomePage } from './pages/HomePage'
import { MoviePage } from './pages/MoviePage'
import { FavPage } from './pages/FavPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './contexts/FavoritesPorvider'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/details' element={<MoviePage />} />
          <Route path='/favorites' element={<FavPage />} />
        </Routes>
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
)
