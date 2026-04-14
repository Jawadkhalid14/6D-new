import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const features = [
  {
    title: '24/7 Monitoring',
    description: 'Round-the-clock system monitoring to catch issues before they affect your users.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: 'Regular Updates',
    description: 'Security patches, dependency updates, and performance optimizations — automatically handled.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: 'Bug Fixes',
    description: 'Quick turnaround on bug fixes with prioritized response based on severity.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Backup & Recovery',
    description: 'Automated backups and disaster recovery plans to keep your data safe.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
  },
]

const MaintenanceSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Main card animations
  const cardOpacity = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [0, 1, 1, 0])
  const cardY = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [80, 0, 0, -80])
  const cardScale = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [0.95, 1, 1, 0.95])
  
  // Header animations
  const headerOpacity = useTransform(scrollYProgress, [0.08, 0.2, 0.7, 0.85], [0, 1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0.08, 0.2, 0.7, 0.85], [30, 0, 0, -30])
  
  // Feature card animations - staggered
  const feature1Opacity = useTransform(scrollYProgress, [0.15, 0.28, 0.68, 0.83], [0, 1, 1, 0])
  const feature1Y = useTransform(scrollYProgress, [0.15, 0.28, 0.68, 0.83], [30, 0, 0, -30])
  
  const feature2Opacity = useTransform(scrollYProgress, [0.18, 0.31, 0.7, 0.85], [0, 1, 1, 0])
  const feature2Y = useTransform(scrollYProgress, [0.18, 0.31, 0.7, 0.85], [30, 0, 0, -30])
  
  const feature3Opacity = useTransform(scrollYProgress, [0.21, 0.34, 0.72, 0.87], [0, 1, 1, 0])
  const feature3Y = useTransform(scrollYProgress, [0.21, 0.34, 0.72, 0.87], [30, 0, 0, -30])
  
  const feature4Opacity = useTransform(scrollYProgress, [0.24, 0.37, 0.74, 0.89], [0, 1, 1, 0])
  const feature4Y = useTransform(scrollYProgress, [0.24, 0.37, 0.74, 0.89], [30, 0, 0, -30])
  
  const featureAnimations = [
    { opacity: feature1Opacity, y: feature1Y },
    { opacity: feature2Opacity, y: feature2Y },
    { opacity: feature3Opacity, y: feature3Y },
    { opacity: feature4Opacity, y: feature4Y },
  ]
  
  // Stats animations
  const statsOpacity = useTransform(scrollYProgress, [0.35, 0.48, 0.72, 0.87], [0, 1, 1, 0])
  const statsY = useTransform(scrollYProgress, [0.35, 0.48, 0.72, 0.87], [20, 0, 0, -20])

  return (
    <section 
      ref={sectionRef} 
      id="maintenance"
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="relative"
          style={{ opacity: cardOpacity, y: cardY, scale: cardScale }}
        >
          {/* Main Card */}
          <div className="relative rounded-3xl overflow-hidden">
            {/* Gradient Border */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-3xl opacity-50" />
            
            {/* Inner Card */}
            <div className="relative bg-gray-900/95 backdrop-blur-xl rounded-3xl p-8 md:p-12">
              {/* Header */}
              <motion.div 
                className="text-center mb-12"
                style={{ opacity: headerOpacity, y: headerY }}
              >
                <motion.span 
                  className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-medium mb-4"
                  whileHover={{ scale: 1.05, borderColor: 'rgba(168, 85, 247, 0.5)' }}
                  transition={{ duration: 0.2 }}
                >
                  Ongoing Support
                </motion.span>
                
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                    Maintenance & 
                  </span>
                  <br className="md:hidden" />
                  <span className="text-white"> Consistent Management</span>
                </h2>
                
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Your product doesn't stop after launch. We provide ongoing maintenance and support to keep your SaaS running smoothly.
                </p>
              </motion.div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="group"
                    style={{ opacity: featureAnimations[index].opacity, y: featureAnimations[index].y }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 h-full hover:border-purple-500/30 hover:bg-gray-800/70 transition-all duration-300">
                      <motion.div 
                        className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4"
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {feature.icon}
                      </motion.div>
                      <motion.h3 
                        className="text-white font-semibold mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        viewport={{ once: false }}
                      >
                        {feature.title}
                      </motion.h3>
                      <motion.p 
                        className="text-gray-400 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        viewport={{ once: false }}
                      >
                        {feature.description}
                      </motion.p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Stats */}
              <motion.div 
                className="mt-12 pt-8 border-t border-gray-700/50"
                style={{ opacity: statsOpacity, y: statsY }}
              >
                <div className="grid grid-cols-3 gap-8 text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      99.9%
                    </div>
                    <div className="text-gray-500 text-sm mt-1">Uptime Guarantee</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                      &lt;2hr
                    </div>
                    <div className="text-gray-500 text-sm mt-1">Response Time</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                      24/7
                    </div>
                    <div className="text-gray-500 text-sm mt-1">Monitoring</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default MaintenanceSection
