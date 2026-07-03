import Nav from './components/Nav'
import Footer from './components/Footer'
import BookmarkRibbon from './components/BookmarkRibbon'
import Film from './sections/Film'
import World from './sections/World'
import Cakes from './sections/Cakes'
import TheMenu from './sections/TheMenu'
import Visit from './sections/Visit'

export default function App() {
  return (
    <>
      <BookmarkRibbon />
      <Nav />
      <main id="main-content">
        <Film />
        <World />
        <Cakes />
        <TheMenu />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
