import { Suspense, lazy, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import Navbar from './components/navbar'

const Home = lazy(() => import('./pages/home'))
const ExploreIndia = lazy(() => import('./pages/explore-india'))
const StatePage = lazy(() => import('./pages/state-page'))
const CityPage = lazy(() => import('./pages/city-page'))
const PlacePage = lazy(() => import('./pages/place-page'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  const [bentoHovered, setBentoHovered] = useState(false)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar blurred={bentoHovered} />
      <Suspense
        fallback={
          <main className="flex min-h-[60vh] items-center justify-center">
            <span className="font-heading text-h5 text-muted-foreground">Packing our bags…</span>
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<Home onBentoHover={setBentoHovered} />} />
          <Route path="/explore" element={<ExploreIndia />} />
          <Route path="/state/:name" element={<StatePage />} />
          <Route path="/state/:name/:city" element={<CityPage />} />
          <Route path="/state/:name/:city/:place" element={<PlacePage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
