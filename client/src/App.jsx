import { useState } from 'react'

import Navbar from './components/navbar'
import Hero from './components/hero'
import WhatWeDo from './components/what-we-do'
import OneSearch from './components/one-search'
import Comparison from './components/comparison'
import DestinationPage from './components/destination-page'
import DiscoveryHub from './components/discovery-hub'
import Regions from './components/regions'
import FinalCta from './components/final-cta'

function App() {
  const [bentoHovered, setBentoHovered] = useState(false)

  return (
    <>
      <Navbar blurred={bentoHovered} />
      <main>
        <Hero onBentoHover={setBentoHovered} />
        <WhatWeDo />
        <OneSearch />
        <Comparison />
        <DestinationPage />
        <DiscoveryHub />
        <Regions />
        <FinalCta />
      </main>
    </>
  )
}

export default App