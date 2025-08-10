import React from 'react'
import { Sun, Moon } from 'lucide-react'

const DarkModeToggle = ({ darkMode, setDarkMode }) => {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="fixed top-24 right-4 z-40 w-12 h-12 bg-white dark:bg-secondary-700 rounded-full shadow-lg border border-secondary-200 dark:border-secondary-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl"
      aria-label="Toggle dark mode"
    >
      {darkMode ? (
        <Sun size={20} className="text-yellow-500" />
      ) : (
        <Moon size={20} className="text-secondary-700" />
      )}
    </button>
  )
}

export default DarkModeToggle
