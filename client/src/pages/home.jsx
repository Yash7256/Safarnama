import Hero from '../components/hero'
import WhatWeDo from '../components/what-we-do'
import OneSearch from '../components/one-search'
import Comparison from '../components/comparison'
import DestinationPage from '../components/destination-page'
import DiscoveryHub from '../components/discovery-hub'
import Regions from '../components/regions'
import FinalCta from '../components/final-cta'
import Footer from '../components/footer'

function Home({ onBentoHover }) {
  return (
    <main>
      <Hero onBentoHover={onBentoHover} />
      <WhatWeDo />
      <OneSearch />
      <Comparison />
      <DestinationPage />
      <DiscoveryHub />
      <Regions />
      <FinalCta />
      <Footer />
    </main>
  )
}

export default Home
