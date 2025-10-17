import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Users, 
  Target, 
  Award, 
  Heart,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const values = [
    {
      icon: Target,
      title: 'Quality First',
      description: 'We never compromise on quality. Every line of code is written with precision and every feature is thoroughly tested.'
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our success. We work closely with you to understand your needs and deliver solutions that exceed expectations.'
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'We stay ahead of technology trends and continuously explore new ways to solve complex problems efficiently.'
    },
    {
      icon: Heart,
      title: 'Transparency',
      description: 'Clear communication and regular updates keep you informed throughout the entire development process.'
    }
  ]

  const achievements = [
    { number: '5+', label: 'Years of Excellence' },
    { number: '100%', label: 'Client Focused' },
    { number: 'Modern', label: 'Technologies' },
    { number: '24/7', label: 'Support' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="about" className="section-padding bg-white dark:bg-secondary-900">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4 mr-2" />
              About Our Company
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-900 dark:text-white mb-6">
              Building the Future of
              <span className="gradient-text block">Digital Innovation</span>
            </h2>
            
            <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-8 leading-relaxed">
              At GP Bridge Flow, we're passionate about transforming ideas into reality through 
              cutting-edge software solutions. Our team of experienced developers and designers 
              work together to create applications that not only meet your requirements but 
              exceed your expectations.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">Expert Team</h4>
                  <p className="text-secondary-600 dark:text-secondary-400">Our developers bring years of experience across multiple technologies and industries.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">Agile Methodology</h4>
                  <p className="text-secondary-600 dark:text-secondary-400">We follow agile development practices to ensure timely delivery and flexibility.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">24/7 Support</h4>
                  <p className="text-secondary-600 dark:text-secondary-400">Round-the-clock support to ensure your applications run smoothly.</p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Visual Content */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl dark:shadow-strong p-8">
              {/* Company Stats */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center p-4 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900 dark:to-primary-800 rounded-xl">
                    <div className="text-2xl md:text-3xl font-bold text-primary-600 mb-1">
                      {achievement.number}
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">
                      {achievement.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Values Grid */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">Our Core Values</h3>
                <div className="grid grid-cols-1 gap-4">
                  {values.map((value, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-secondary-700 rounded-lg">
                      <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <value.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-secondary-900 dark:text-white text-sm mb-1">{value.title}</h4>
                        <p className="text-xs text-secondary-600 dark:text-secondary-400">{value.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <Award className="w-6 h-6 text-white" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <Heart className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
