import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import ProcessSection from './components/ProcessSection'
import WhyUsSection from './components/WhyUsSection'
import MaintenanceSection from './components/MaintenanceSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-300 text-white overflow-x-hidden">
        <Navbar />
        
        <main>
          <HeroSection />
          <ServicesSection />
          <ProcessSection />
          <WhyUsSection />
          <MaintenanceSection />
          <AboutSection />
          <ContactSection />
        </main>
      </div>
    </Router>
  )
}

export default App
