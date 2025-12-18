import { useState } from 'react'
import './App.css'
// import Header from './components/Navbar'
// import "primeicons/primeicons.css"
import ImageCarousel from './components/ImageCarousel'
import About from './components/About'
import ConferenceHighlights from './components/ConferenceHighlights'
import CommitteeSection from './components/CommitteeSection'
import CMTAcknowledgment from './components/CMTAcknowledgment'
import SponsorsCarousel from './components/SponsorsCarousel'
import SponsorshipTicker from './components/SponsorshipTicker'
import Footer from './components/Footer'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ImageCarousel />
      {/* <Header /> */}
      <About />
      <ConferenceHighlights />
      <CommitteeSection />
      <CMTAcknowledgment />
      <SponsorsCarousel />
      <SponsorshipTicker />
      <Footer />
    </>
  )
}

export default App
