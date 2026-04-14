import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Discovery Call',
    description: 'We start with a free 30-minute call to understand your vision, goals, and challenges. No commitments, just conversation.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description: 'We create a detailed roadmap with timelines, milestones, and deliverables. You know exactly what to expect and when.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    gradient: 'from-orange-400 to-red-500',
  },
  {
    number: '03',
    title: 'Design & Development',
    description: 'Our team brings your product to life with modern design and clean code. Weekly updates keep you in the loop.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description: 'We deploy your product, monitor performance, and help you acquire your first users. Then we scale together.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    gradient: 'from-purple-400 to-pink-500',
  },
]

const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Header animations
  const headerOpacity = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [0, 1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [60, 0, 0, -60])
  
  // Connection line
  const lineScale = useTransform(scrollYProgress, [0.1, 0.35], [0, 1])
  
  // Step card animations - staggered for each card
  const step1Opacity = useTransform(scrollYProgress, [0.1, 0.25, 0.7, 0.85], [0, 1, 1, 0])
  const step1Y = useTransform(scrollYProgress, [0.1, 0.25, 0.7, 0.85], [50, 0, 0, -50])
  
  const step2Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.72, 0.87], [0, 1, 1, 0])
  const step2Y = useTransform(scrollYProgress, [0.15, 0.3, 0.72, 0.87], [50, 0, 0, -50])
  
  const step3Opacity = useTransform(scrollYProgress, [0.2, 0.35, 0.74, 0.89], [0, 1, 1, 0])
  const step3Y = useTransform(scrollYProgress, [0.2, 0.35, 0.74, 0.89], [50, 0, 0, -50])
  
  const step4Opacity = useTransform(scrollYProgress, [0.25, 0.4, 0.76, 0.91], [0, 1, 1, 0])
  const step4Y = useTransform(scrollYProgress, [0.25, 0.4, 0.76, 0.91], [50, 0, 0, -50])
  
  const stepAnimations = [
    { opacity: step1Opacity, y: step1Y },
    { opacity: step2Opacity, y: step2Y },
    { opacity: step3Opacity, y: step3Y },
    { opacity: step4Opacity, y: step4Y },
  ]
  
  // CTA animations
  const ctaOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.75, 0.9], [0, 1, 1, 0])
  const ctaY = useTransform(scrollYProgress, [0.35, 0.5, 0.75, 0.9], [30, 0, 0, -30])

  return (
    <section 
      ref={sectionRef} 
      id="process"
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <span className="inline-block text-blue-400/80 text-sm font-medium tracking-widest uppercase mb-4">
            — How We Work —
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Our Process
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            A proven 4-step process that takes you from idea to a thriving product.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop - Animated */}
          <motion.div 
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/30 via-orange-500/30 to-purple-500/30 -translate-y-1/2"
            style={{ scaleX: lineScale, originX: 0 }}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                style={{ opacity: stepAnimations[index].opacity, y: stepAnimations[index].y }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative"
              >
                {/* Step Card */}
                <div className="bg-gray-900/60 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 h-full hover:border-gray-600/50 hover:bg-gray-900/80 transition-all duration-300 group">
                  {/* Step Number & Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div 
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.gradient} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}
                      whileHover={{ 
                        scale: 1.15,
                        filter: "brightness(1.2)",
                      }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: "center" }}
                    >
                      <motion.div
                        className="group-hover:scale-110 group-hover:text-white/90 transition-transform duration-300"
                        whileHover={{ rotate: [0, -15, 15, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {step.icon}
                      </motion.div>
                    </motion.div>
                    <span className={`text-4xl font-bold bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent opacity-30 group-hover:opacity-70 transition-opacity duration-300`}>
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <motion.h3 
                    className="text-xl font-bold text-white mb-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    viewport={{ once: false }}
                  >
                    {step.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p 
                    className="text-gray-400 text-sm leading-relaxed"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    viewport={{ once: false }}
                  >
                    {step.description}
                  </motion.p>
                </div>

                {/* Arrow for desktop - between cards - Animated */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <motion.svg 
                      className="w-8 h-8 text-gray-500"
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-12"
          style={{ opacity: ctaOpacity, y: ctaY }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="font-medium">Start with a free discovery call</span>
            <motion.svg 
              className="w-5 h-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default ProcessSection
