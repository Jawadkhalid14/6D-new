import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const stats = [
  { value: '50+', label: 'Projects Delivered', gradient: 'from-blue-400 to-cyan-400' },
  { value: '95%', label: 'Client Satisfaction', gradient: 'from-emerald-400 to-teal-400' },
  { value: '24/7', label: 'Support Available', gradient: 'from-violet-400 to-purple-400' },
]

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Header animations
  const headerOpacity = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [0, 1, 1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.15, 0.75, 0.9], [60, 0, 0, -60])
  
  // Stats animations - staggered
  const stat1Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.7, 0.85], [0, 1, 1, 0])
  const stat1Y = useTransform(scrollYProgress, [0.15, 0.3, 0.7, 0.85], [30, 0, 0, -30])
  
  const stat2Opacity = useTransform(scrollYProgress, [0.2, 0.35, 0.72, 0.87], [0, 1, 1, 0])
  const stat2Y = useTransform(scrollYProgress, [0.2, 0.35, 0.72, 0.87], [30, 0, 0, -30])
  
  const stat3Opacity = useTransform(scrollYProgress, [0.25, 0.4, 0.74, 0.89], [0, 1, 1, 0])
  const stat3Y = useTransform(scrollYProgress, [0.25, 0.4, 0.74, 0.89], [30, 0, 0, -30])
  
  const statAnimations = [
    { opacity: stat1Opacity, y: stat1Y },
    { opacity: stat2Opacity, y: stat2Y },
    { opacity: stat3Opacity, y: stat3Y },
  ]

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/5 via-purple-500/5 to-pink-500/5 rounded-full blur-3xl pointer-events-none"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          className="text-center"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <span className="inline-block text-cyan-400/80 text-sm font-medium tracking-widest uppercase mb-4">
            — Who We Are —
          </span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              About 6Dynamic
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-8">
            We're a team of engineers, designers, and strategists passionate about building and scaling SaaS products. 
            Whether you're starting from scratch, need to enhance your existing product, or ready to scale — we've got the expertise to make it happen.
          </p>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-12">
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.label}
                className="text-center"
                style={{ opacity: statAnimations[index].opacity, y: statAnimations[index].y }}
                whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              >
                <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
