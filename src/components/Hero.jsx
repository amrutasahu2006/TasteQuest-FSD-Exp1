import React from 'react'

const Hero = () => {
  const scrollToMenu = () => {
    const menuSection = document.querySelector('#menu')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <div className="max-w-4xl mx-auto">
          {/* Logo & Tagline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-shadow animate-fade-in">
            TasteQuest
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 text-shadow animate-slide-up max-w-2xl mx-auto">
            Authentic Indian cuisine with traditional flavors and modern elegance
          </p>
          
          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <button 
              onClick={scrollToMenu}
              className="btn-primary text-lg px-8 py-4"
            >
              View Our Menu
            </button>
            <button 
              onClick={scrollToContact}
              className="btn-secondary text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-secondary-900"
            >
              Reserve a Table
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 text-white/20 text-6xl animate-float">
        🍛
      </div>
      <div className="absolute top-40 right-10 text-white/20 text-4xl animate-float" style={{ animationDelay: '1s' }}>
        🌶️
      </div>
      <div className="absolute bottom-40 left-20 text-white/20 text-5xl animate-float" style={{ animationDelay: '2s' }}>
        🧡
      </div>
    </section>
  )
}

export default Hero
