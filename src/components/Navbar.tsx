import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const navLinks = [
    { name: 'Home', href: '#hero', isAnchor: true },
    { name: 'Services', href: '#services', isAnchor: true },
    { name: 'About', href: '#about', isAnchor: true },
    { name: 'Contact', href: '#contact', isAnchor: true },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-4"
      >
        {/* Desktop Navbar */}
        <motion.div
          className={`hidden md:flex items-center justify-center space-x-12 px-10 py-4 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-gray-500/20 backdrop-blur-md border border-gray-400/20 shadow-lg'
              : 'bg-gray-600/15 backdrop-blur-sm border border-gray-500/10'
          }`}
        >
          {navLinks.map((link) => (
            link.isAnchor ? (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors duration-200 text-base font-medium"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className="text-gray-300 hover:text-white transition-colors duration-200 text-base font-medium"
              >
                {link.name}
              </Link>
            )
          ))}
        </motion.div>

        {/* Mobile Navbar - Logo on Left, Hamburger on Right */}
        <motion.div
          className={`md:hidden flex items-center justify-between w-full max-w-md px-4 py-2 rounded-full transition-all duration-300 bg-gray-500/20 backdrop-blur-md border border-gray-400/20 ${
            isScrolled
              ? 'bg-gray-500/30 shadow-lg'
              : ''
          }`}
        >
          {/* Logo on Left - Takes ~half the navbar width */}
          <Link to="/" className="flex items-center flex-1 max-w-[45%]">
            <img 
              src="/logo512.png" 
              alt="6Dynamic" 
              className="h-10 w-full object-contain object-left"
            />
          </Link>

          {/* Hamburger on Right */}
          <button
            className="text-white p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </motion.div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] md:hidden bg-dark-300/95 backdrop-blur-xl"
          >
            <img 
              src="/logo-at-1.png" 
              alt="6Dynamic" 
              className="h-10 w-full object-contain object-left mt-5 ml-auto"
            />
            {/* Close Button */}
            <div className="absolute top-4 right-4">
              <button
                className="text-white p-3 rounded-full bg-gray-500/20 backdrop-blur-md border border-gray-400/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Centered Links */}
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="w-1/2"
                >
                  {link.isAnchor ? (
                    <a
                      href={link.href}
                      className="block text-center text-white text-3xl font-semibold py-4 hover:text-primary-400 transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="block text-center text-white text-3xl font-semibold py-4 hover:text-primary-400 transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
