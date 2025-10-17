import React from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-12 h-6 bg-secondary-300 dark:bg-secondary-600 rounded-full p-1 transition-all duration-300 focus:outline-none"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle dark mode"
    >
      {/* Toggle Background */}
      <motion.div
        className="absolute inset-0 rounded-full transition-colors duration-300"
        animate={{
          backgroundColor: theme === 'dark' ? '#1e293b' : '#cbd5e1'
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />
      
      {/* Toggle Circle */}
      <motion.div
        className="relative w-4 h-4 bg-white rounded-full shadow-lg flex items-center justify-center"
        animate={{
          x: theme === 'dark' ? 24 : 0
        }}
        transition={{ 
          type: 'spring', 
          stiffness: 500, 
          damping: 30,
          duration: 0.3
        }}
      >
        {/* Icon */}
        <motion.div
          animate={{
            rotate: theme === 'dark' ? 180 : 0,
            scale: theme === 'dark' ? 1.2 : 1
          }}
          transition={{ 
            duration: 0.3, 
            ease: 'easeInOut' 
          }}
        >
          {theme === 'dark' ? (
            <Moon className="w-2.5 h-2.5 text-primary-600" />
          ) : (
            <Sun className="w-2.5 h-2.5 text-yellow-500" />
          )}
        </motion.div>
      </motion.div>

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0"
        animate={{
          opacity: theme === 'dark' ? 0.1 : 0,
          backgroundColor: '#3b82f6'
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  )
}

export default ThemeToggle
