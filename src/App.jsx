import CareProgramsSection from './components/CareProgramsSection'
import ComparisonSection from './components/ComparisonSection'
import ContactSection from './components/ContactSection'
import ExperienceBanner from './components/ExperienceBanner'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import HowItWorksSection from './components/HowItWorksSection'
import LocationSection from './components/LocationSection'
import Navbar from './components/Navbar'
import SpacesSection from './components/SpacesSection'
import TestimonialsSection from './components/TestimonialsSection'
import WhatsAppWidget from './components/WhatsAppWidget'

function App() {
  return (
    <div className="min-h-screen bg-[#f8f7f3] pb-12 text-[#14284b] md:pb-0">
      <Navbar />
      <main>
        <HeroSection />
        <CareProgramsSection />
        <SpacesSection />
        <ComparisonSection />
        <TestimonialsSection />
        <HowItWorksSection />
        <LocationSection />
        <FaqSection />
        <ExperienceBanner />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  )
}

export default App
