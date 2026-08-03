import { useState } from 'react'

import Navbar from './components/navbar'
import Hero from './components/hero'

function App() {
  const [bentoHovered, setBentoHovered] = useState(false)

  return (
    <>
      <Navbar blurred={bentoHovered} />
      <main>
        <Hero onBentoHover={setBentoHovered} />
      </main>
    </>
  )
}

export default App