import React from 'react'
import { Phone } from 'lucide-react'

const FloatingOrderButton = ({ isVisible }) => {
  const handleClick = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-40 bg-primary-500 hover:bg-primary-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-xl md:hidden ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
      aria-label="Order now"
    >
      <Phone size={24} />
    </button>
  )
}

export default FloatingOrderButton
