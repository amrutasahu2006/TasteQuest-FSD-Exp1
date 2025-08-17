import React, { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import FoodJourney from './components/FoodJourney'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingOrderButton from './components/FloatingOrderButton'
import DarkModeToggle from './components/DarkModeToggle'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode))
    }

    // Show floating button after scroll
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Apply dark mode to document
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'dark bg-secondary-900 text-white' : 'bg-white text-secondary-900'
    }`}>
      <Navigation darkMode={darkMode} />
      <Hero />
      <Menu />
      <Gallery />
      <FoodJourney />
      <About />
      <Contact />
      <Footer />
      
      {/* Floating Elements */}
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <FloatingOrderButton isVisible={isVisible} />
    </div>
  )
}

export default App
