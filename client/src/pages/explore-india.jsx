import Footer from "../components/footer"
import FinalCta from "../components/final-cta"
import ExploreHero from "../components/explore/explore-hero"
import ExploreRegions from "../components/explore/explore-regions"

function ExploreIndia() {
  return (
    <>
      <main>
        <ExploreHero>
          <ExploreRegions />
          <FinalCta embedded />
        </ExploreHero>
      </main>
      <Footer />
    </>
  )
}

export default ExploreIndia
