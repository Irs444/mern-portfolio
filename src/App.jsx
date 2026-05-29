import Navbar from './components/layout/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import SkillsSection from './components/sections/SkillsSection'
import ProjectsSection from './components/sections/ProjectsSection'
import ExperienceSection from './components/sections/ExperienceSection'
import ServicesSection from './components/sections/ServicesSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import ResumeSection from './components/sections/ResumeSection'
import BlogSection from './components/sections/BlogSection'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/layout/Footer'
import ScrollTop from './components/comman/ScrollTop'
import CTASection from './components/sections/CTASection'
import { SnackbarProvider } from './context/SnackBarContext'

function App() {
  return (
    <>
      <SnackbarProvider>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CTASection />
        <ContactSection />
        <Footer />
        <ScrollTop />
      </SnackbarProvider>
    </>
  )
}

export default App