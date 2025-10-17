import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Code2, Users, Zap } from 'lucide-react'

const Hero: React.FC = () => {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Support' },
    { number: '100%', label: 'Client Focused' },
    { number: 'Modern', label: 'Technologies' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left pt-20 md:pt-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6"
            >
              <Zap className="w-4 h-4 mr-2" />
              Trusted Software Solutions
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 dark:text-white mb-6 leading-tight"
            >
              Building Digital
              <span className="gradient-text block">Excellence</span>
              <span className="text-secondary-700 dark:text-secondary-300">Together</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-secondary-600 dark:text-secondary-400 mb-8 max-w-2xl"
            >
              We transform innovative ideas into powerful software solutions. 
              From web applications to mobile apps, we deliver cutting-edge technology 
              that drives your business forward.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a className="btn-primary inline-flex items-center" href="#contact">
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a className="btn-secondary" href="#about">
                Learn More
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-secondary-200 dark:border-secondary-700"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary-600 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-secondary-600 dark:text-secondary-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl dark:shadow-strong p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Mock Dashboard */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                
                <div className="space-y-3">
                  <div className="h-4 bg-secondary-200 dark:bg-secondary-600 rounded w-3/4"></div>
                  <div className="h-4 bg-primary-200 dark:bg-primary-700 rounded w-1/2"></div>
                  <div className="h-4 bg-secondary-200 dark:bg-secondary-600 rounded w-2/3"></div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="bg-primary-100 dark:bg-primary-900 rounded-lg p-4 text-center">
                    <Code2 className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                    <div className="text-sm font-medium text-primary-700 dark:text-primary-300">Development</div>
                  </div>
                  <div className="bg-accent-100 dark:bg-accent-900 rounded-lg p-4 text-center">
                    <Users className="w-6 h-6 text-accent-600 dark:text-accent-400 mx-auto mb-2" />
                    <div className="text-sm font-medium text-accent-700 dark:text-accent-300">Team</div>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900 rounded-lg p-4 text-center">
                    <Zap className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
                    <div className="text-sm font-medium text-green-700 dark:text-green-300">Innovation</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <Code2 className="w-8 h-8 text-white" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -right-4 w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <Zap className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
