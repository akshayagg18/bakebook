import Hero from './Hero'
import DutchPancakesSection from './DutchPancakesSection'
import WhatsOnTheTable from './WhatsOnTheTable'
import FeaturedStrip from './FeaturedStrip'
import CakesSection from './CakesSection'
import Contact from './Contact'

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <DutchPancakesSection />
      <WhatsOnTheTable />
      <FeaturedStrip />
      <CakesSection />
      <Contact />
    </main>
  )
}
