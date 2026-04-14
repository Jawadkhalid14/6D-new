import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ServiceCard {
  title: string
  subtitle: string
  description: string
  features: string[]
  icon: React.ReactNode
  gradient: string
  borderGradient: string
}

const services: ServiceCard[] = [
  {
    title: 'Idea to Scale',
    subtitle: 'From Zero to Revenue',
    description: 'Got an idea? We take it from validation to a fully scaled, revenue-generating SaaS product. Our end-to-end approach covers everything.',
    features: [
      'Market & competitor validation',
      'MVP development in weeks',
      'Get your first 10 paying users',
      'Scale to thousands of users',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-orange-400 via-orange-500 to-red-500',
    borderGradient: 'from-orange-400 to-red-500',
  },
  {
    title: 'Features & Maintenance',
    subtitle: 'For Existing SaaS',
    description: 'Already have a SaaS product? We help you add new features, fix bugs, optimize performance, and keep your product running smoothly.',
    features: [
      'New feature development',
      'Bug fixes & optimization',
      'Security updates & patches',
      'Performance improvements',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    borderGradient: 'from-emerald-400 to-cyan-500',
  },
  {
    title: 'Scale Your Business',
    subtitle: 'Growth & Expansion',
    description: 'Ready to grow? We help you scale your SaaS or business with robust infrastructure, growth strategies, and continuous optimization.',
    features: [
      'Infrastructure scaling',
      'Growth strategy & execution',
      'Marketing & user acquisition',
      'Analytics & optimization',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    gradient: 'from-purple-400 via-violet-500 to-pink-500',
    borderGradient: 'from-purple-400 to-pink-500',
  },
]

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Header animations
  const headerOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [60, 0, 0, -60])
  
  // Card animations - staggered scroll-linked
  const card1Opacity = useTransform(scrollYProgress, [0.05, 0.2, 0.8, 0.95], [0, 1, 1, 0])
  const card1Y = useTransform(scrollYProgress, [0.05, 0.2, 0.8, 0.95], [80, 0, 0, -80])
  
  const card2Opacity = useTransform(scrollYProgress, [0.1, 0.25, 0.75, 0.9], [0, 1, 1, 0])
  const card2Y = useTransform(scrollYProgress, [0.1, 0.25, 0.75, 0.9], [80, 0, 0, -80])
  
  const card3Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.7, 0.85], [0, 1, 1, 0])
  const card3Y = useTransform(scrollYProgress, [0.15, 0.3, 0.7, 0.85], [80, 0, 0, -80])

  const cardAnimations = [
    { opacity: card1Opacity, y: card1Y },
    { opacity: card2Opacity, y: card2Y },
    { opacity: card3Opacity, y: card3Y },
  ]

  return (
    <section 
      ref={sectionRef} 
      id="services"
      className="min-h-screen py-20 px-4 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <span className="inline-block text-orange-400/80 text-sm font-medium tracking-widest uppercase mb-4">
            — What We Do —
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto">
            Whether you're starting from scratch, maintaining an existing product, or ready to scale — we've got you covered.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              style={{ 
                opacity: cardAnimations[index].opacity, 
                y: cardAnimations[index].y 
              }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative"
            >
              {/* Gradient border effect */}
              <motion.div 
                className={`absolute -inset-[1px] bg-gradient-to-r ${service.borderGradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`}
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1 }}
              />
              <div className={`absolute -inset-[1px] bg-gradient-to-r ${service.borderGradient} rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
              
              <div className="relative bg-gray-900/90 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 h-full group-hover:border-transparent transition-all duration-500">
                {/* Icon */}
                <motion.div 
                  className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 text-white shadow-lg`}
                  whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  {service.icon}
                </motion.div>

                {/* Subtitle */}
                <motion.span 
                  className={`text-sm font-medium bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent inline-block`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  viewport={{ once: false }}
                >
                  {service.subtitle}
                </motion.span>

                {/* Title */}
                <motion.h3 
                  className="text-2xl font-bold mt-2 mb-4 text-white"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  viewport={{ once: false }}
                >
                  {service.title}
                </motion.h3>

                {/* Description */}
                <motion.p 
                  className="text-gray-400 leading-relaxed mb-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: false }}
                >
                  {service.description}
                </motion.p>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, i) => (
                    <li 
                      key={i} 
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <motion.svg 
                        className={`w-5 h-5 flex-shrink-0 bg-gradient-to-r ${service.gradient} rounded-full p-1 text-white`} 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </motion.svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.a
                  href="#contact"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r ${service.gradient} text-white text-sm font-medium hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
