import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const contactInfo = [
  {
    title: 'Email',
    value: 'contact@6dynamic.com',
    href: 'mailto:contact@6dynamic.com',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Location',
    value: 'Remote-first, Global',
    href: null,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Response Time',
    value: 'Within 24 hours',
    href: null,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Header animations
  const headerOpacity = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [0, 1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [80, 0, 0, -80])
  const headerScale = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [0.95, 1, 1, 0.95])
  
  // Contact card animations - staggered
  const card1Opacity = useTransform(scrollYProgress, [0.2, 0.35, 0.7, 0.85], [0, 1, 1, 0])
  const card1Y = useTransform(scrollYProgress, [0.2, 0.35, 0.7, 0.85], [40, 0, 0, -40])
  
  const card2Opacity = useTransform(scrollYProgress, [0.25, 0.4, 0.72, 0.87], [0, 1, 1, 0])
  const card2Y = useTransform(scrollYProgress, [0.25, 0.4, 0.72, 0.87], [40, 0, 0, -40])
  
  const card3Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.74, 0.89], [0, 1, 1, 0])
  const card3Y = useTransform(scrollYProgress, [0.3, 0.45, 0.74, 0.89], [40, 0, 0, -40])
  
  const cardAnimations = [
    { opacity: card1Opacity, y: card1Y },
    { opacity: card2Opacity, y: card2Y },
    { opacity: card3Opacity, y: card3Y },
  ]
  
  // Footer animation
  const footerOpacity = useTransform(scrollYProgress, [0.4, 0.55, 0.75, 0.9], [0, 1, 1, 0])

  return (
    <section 
      ref={sectionRef} 
      id="contact"
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* Animated background */}
      <motion.div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-orange-500/10 to-transparent rounded-full blur-3xl pointer-events-none"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          style={{ opacity: headerOpacity, y: headerY, scale: headerScale }}
        >
          <span className="inline-block text-orange-400/80 text-sm font-medium tracking-widest uppercase mb-4">
            — Get In Touch —
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Have an Idea?
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Let's discuss how we can turn your vision into reality. Book a free 30-minute call with us.
          </p>

          {/* Calendly CTA */}
          <motion.a
            href="https://calendly.com/contact-6dynamic/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full overflow-hidden transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Pulsing glow effect */}
            <motion.span 
              className="absolute inset-0 bg-gradient-to-r from-orange-400 via-orange-600 to-red-600 rounded-full blur-xl opacity-50"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Gradient background */}
            <span className="absolute inset-0 bg-gradient-to-r from-orange-400 via-orange-600 to-red-600 group-hover:opacity-0 transition-opacity duration-300" />
            
            {/* Gradient border (visible on hover) */}
            <span className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-orange-400 via-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="absolute inset-[2px] rounded-full bg-dark-300" />
            </span>
            
            {/* Button content */}
            <span className="relative flex items-center gap-3 text-white text-lg font-semibold group-hover:font-bold transition-all duration-300">
              <motion.svg 
                className="w-6 h-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </motion.svg>
              Book a Free Call
              <motion.svg 
                className="w-5 h-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M14 5l7 7m0 0l-7 7m7-7H3" 
                />
              </motion.svg>
            </span>
          </motion.a>
        </motion.div>

        {/* Contact Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {contactInfo.map((info, index) => {
            const CardContent = (
              <>
                <motion.div 
                  className="w-12 h-12 mx-auto rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  {info.icon}
                </motion.div>
                <h3 className="text-white font-semibold mb-1">{info.title}</h3>
                <p className={`text-sm ${info.href ? 'text-blue-400 hover:text-blue-300' : 'text-gray-400'}`}>{info.value}</p>
              </>
            )

            return info.href ? (
              <motion.a
                key={info.title}
                href={info.href}
                className="block p-6 rounded-2xl bg-gray-800/30 border border-gray-700/30 hover:bg-gray-800/50 hover:border-blue-500/30 transition-all duration-300 group cursor-pointer"
                style={{ opacity: cardAnimations[index].opacity, y: cardAnimations[index].y }}
                whileHover={{ y: -5 }}
              >
                {CardContent}
              </motion.a>
            ) : (
              <motion.div
                key={info.title}
                className="p-6 rounded-2xl bg-gray-800/30 border border-gray-700/30 hover:bg-gray-800/50 hover:border-gray-600/50 transition-all duration-300 group"
                style={{ opacity: cardAnimations[index].opacity, y: cardAnimations[index].y }}
                whileHover={{ y: -5 }}
              >
                {CardContent}
              </motion.div>
            )
          })}
        </div>

        {/* Footer Note */}
        <motion.p 
          className="text-center text-gray-500 text-sm mt-12"
          style={{ opacity: footerOpacity }}
        >
          © {new Date().getFullYear()} 6Dynamic. All rights reserved.
        </motion.p>
      </div>
    </section>
  )
}

export default ContactSection
