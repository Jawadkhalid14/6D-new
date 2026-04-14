import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const benefits = [
  {
    title: 'End-to-End Ownership',
    description: 'We don\'t just build and leave. From idea validation to scaling — we\'re your long-term technology partner.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Startup Experience',
    description: 'We\'ve built and scaled startups ourselves. We understand the urgency, budget constraints, and need to move fast.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Transparent Pricing',
    description: 'No hidden fees, no surprise invoices. We agree on scope and pricing upfront — you know exactly what you\'re paying for.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Modern Tech Stack',
    description: 'We use battle-tested, scalable technologies. React, Node.js, TypeScript, AWS, and more — built for performance.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: 'Weekly Updates',
    description: 'Stay in the loop with weekly progress reports, demos, and calls. You\'re never left wondering what\'s happening.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Post-Launch Support',
    description: 'We don\'t disappear after launch. Bug fixes, feature updates, scaling help — we\'re here when you need us.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
]

const WhyUsSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Header animations
  const headerOpacity = useTransform(scrollYProgress, [0, 0.12, 0.75, 0.9], [0, 1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.12, 0.75, 0.9], [60, 0, 0, -60])
  
  // Card animations - staggered for each row
  const card1Opacity = useTransform(scrollYProgress, [0.08, 0.2, 0.7, 0.85], [0, 1, 1, 0])
  const card1Y = useTransform(scrollYProgress, [0.08, 0.2, 0.7, 0.85], [40, 0, 0, -40])
  
  const card2Opacity = useTransform(scrollYProgress, [0.1, 0.22, 0.72, 0.87], [0, 1, 1, 0])
  const card2Y = useTransform(scrollYProgress, [0.1, 0.22, 0.72, 0.87], [40, 0, 0, -40])
  
  const card3Opacity = useTransform(scrollYProgress, [0.12, 0.24, 0.74, 0.89], [0, 1, 1, 0])
  const card3Y = useTransform(scrollYProgress, [0.12, 0.24, 0.74, 0.89], [40, 0, 0, -40])
  
  const card4Opacity = useTransform(scrollYProgress, [0.14, 0.26, 0.76, 0.91], [0, 1, 1, 0])
  const card4Y = useTransform(scrollYProgress, [0.14, 0.26, 0.76, 0.91], [40, 0, 0, -40])
  
  const card5Opacity = useTransform(scrollYProgress, [0.16, 0.28, 0.78, 0.93], [0, 1, 1, 0])
  const card5Y = useTransform(scrollYProgress, [0.16, 0.28, 0.78, 0.93], [40, 0, 0, -40])
  
  const card6Opacity = useTransform(scrollYProgress, [0.18, 0.3, 0.8, 0.95], [0, 1, 1, 0])
  const card6Y = useTransform(scrollYProgress, [0.18, 0.3, 0.8, 0.95], [40, 0, 0, -40])
  
  const cardAnimations = [
    { opacity: card1Opacity, y: card1Y },
    { opacity: card2Opacity, y: card2Y },
    { opacity: card3Opacity, y: card3Y },
    { opacity: card4Opacity, y: card4Y },
    { opacity: card5Opacity, y: card5Y },
    { opacity: card6Opacity, y: card6Y },
  ]
  
  // CTA animations
  const ctaOpacity = useTransform(scrollYProgress, [0.3, 0.45, 0.75, 0.9], [0, 1, 1, 0])
  const ctaY = useTransform(scrollYProgress, [0.3, 0.45, 0.75, 0.9], [30, 0, 0, -30])

  return (
    <section 
      ref={sectionRef} 
      id="why-us"
      className="py-20 px-4 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <span className="inline-block text-emerald-400/80 text-sm font-medium tracking-widest uppercase mb-4">
            — Why 6Dynamic —
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Why Work With Us?
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            We're not just developers — we're your partners in building something great.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              style={{ opacity: cardAnimations[index].opacity, y: cardAnimations[index].y }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-6 h-full hover:bg-gray-800/50 hover:border-emerald-500/30 transition-all duration-300">
                {/* Icon */}
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.4 }}
                >
                  {benefit.icon}
                </motion.div>

                {/* Title */}
                <motion.h3 
                  className="text-lg font-bold text-white mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  viewport={{ once: false }}
                >
                  {benefit.title}
                </motion.h3>

                {/* Description */}
                <motion.p 
                  className="text-gray-400 text-sm leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: false }}
                >
                  {benefit.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="mt-16 text-center"
          style={{ opacity: ctaOpacity, y: ctaY }}
        >
          <motion.div 
            className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20"
            whileHover={{ scale: 1.02, borderColor: "rgba(16, 185, 129, 0.4)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center sm:text-left">
              <p className="text-white font-semibold">Ready to build your next big thing?</p>
              <p className="text-gray-400 text-sm">Book a free call and let's discuss your project.</p>
            </div>
            <motion.a
              href="#contact"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyUsSection
