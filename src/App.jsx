import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SpiceMarquee from './components/SpiceMarquee'
import TodaysSpecial from './components/TodaysSpecial'
import Menu from './components/Menu'
import About from './components/About'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import GoogleMap from './components/GoogleMap'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="bg-cream text-charcoal overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SpiceMarquee />
        <TodaysSpecial />
        <Menu />
        <About />
        <Gallery />
        <Reviews />
        <Contact />
        <GoogleMap />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
