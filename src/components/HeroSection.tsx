import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  })

  // Text moves from left (-15%) to center (0%) as user scrolls (desktop only)
  const textX = useTransform(scrollYProgress, [0, 0.5], ['-15%', '0%'])
  
  // Font scale decreases on scroll (1 -> 0.7)
  const textScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.7])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  }

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const buttonVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <section id="hero" ref={sectionRef} className="min-h-screen flex items-start md:items-center justify-center px-4 pt-32 md:pt-0 relative overflow-hidden">
      {/* Logo Background - Top Left on PC, aligned with navbar */}
      <img
        src="/logo-at-1.png"
        alt=""
        className="hidden md:block absolute top-6 left-6 lg:left-12 w-48 lg:w-64 h-auto pointer-events-none z-0"
      />

      {/* Laptop Image on Right - Fading from left to right */}
      <motion.div
        className="absolute right-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-[60%] w-full md:w-3/5 lg:w-1/2 h-auto pointer-events-none scale-100 md:scale-150 opacity-40 md:opacity-100"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <div className="relative">
          <img 
            src="/laptop-faded.png" 
            alt="Laptop with code" 
            className="w-full h-auto object-contain"
          />
          {/* Gradient overlay: visible on left, fades/hides on right */}
          <div className="absolute inset-0 bg-gradient-to-l from-dark-300 via-dark-300/60 to-transparent" />
        </div>
      </motion.div>

      <motion.div 
        className="text-center relative z-10"
        style={{ 
          x: isMobile ? 0 : textX,
          scale: textScale 
        }}
      >
        {/* Validate. Build. Scale. - Stacked on mobile, horizontal on desktop */}
        <motion.h1 
          className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
            variants={wordVariants}
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          >
            Validate.
          </motion.span>
          <motion.span 
            className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-700 bg-clip-text text-transparent"
            variants={wordVariants}
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          >
            Build.
          </motion.span>
          <motion.span 
            className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
            variants={wordVariants}
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          >
            Scale.
          </motion.span>
        </motion.h1>

        {/* CTA Button */}
        <motion.div
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 md:mt-36"
        >
          <a href="#contact" className="group relative px-8 py-4 rounded-full overflow-hidden transition-all duration-300 inline-block">
            {/* Gradient background */}
            <span className="absolute inset-0 bg-gradient-to-r from-orange-400 via-orange-600 to-red-600 group-hover:opacity-0 transition-opacity duration-300" />
            
            {/* Gradient border (visible on hover) */}
            <span className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-orange-400 via-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="absolute inset-[2px] rounded-full bg-dark-300" />
            </span>
            
            {/* Button content */}
            <span className="relative flex items-center gap-3 text-white font-medium group-hover:font-bold transition-all duration-300">
              Let's build my idea
              <svg 
                className="w-5 h-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" 
                />
              </svg>
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
