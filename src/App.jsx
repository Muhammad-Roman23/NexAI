import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Features from './Components/Features'
import Gallery from './Components/Gallery'
// import StatsSection from './Components/ui/stats/stats-grid'
import StatsSection from './Components/StatsSection'
import { AnimatedTestimonialsDemo } from './Components/AnimatedTestimonialsDemo'
import PricingSection from './Components/PricingSection'

// import { GoogleGeminiEffectDemo } from './Components/GoogleGeminiEffectDemo'
// import { GlobeDemo } from './Components/GlobeDemo'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Gallery />
      <StatsSection />
      <AnimatedTestimonialsDemo />
      <PricingSection />
      {/* <GoogleGeminiEffectDemo /> */}
      {/* <GlobeDemo /> */}
    </>
  )
}

export default App