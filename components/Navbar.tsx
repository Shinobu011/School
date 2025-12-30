'use client'

import { useState, useEffect, MouseEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, GraduationCap, Image as ImageIcon, Award, Users, Palette, UserCircle, BookOpen } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import ProgressiveImage from './ProgressiveImage'

type NavItem = {
  name: string
  href: string
  icon: LucideIcon
  isHash?: boolean
  section?: string
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', checkMobile)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  const navItems: NavItem[] = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Overview', href: '/#overview', icon: BookOpen, isHash: true, section: '#overview' },
    { name: 'Laboratories', href: '/#laboratories', icon: GraduationCap, isHash: true, section: '#laboratories' },
    { name: 'Gallery', href: '/#gallery', icon: ImageIcon, isHash: true, section: '#gallery' },
    { name: 'Awards', href: '/awards', icon: Award },
    { name: 'Alumni', href: '/alumni', icon: Users },
    { name: 'Staff', href: '/staff', icon: UserCircle },
    { name: 'Clubs', href: '/#clubs', icon: Palette, isHash: true, section: '#clubs' },
  ]

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, item: NavItem, closeMenu = false) => {
    if (item.isHash && item.section) {
      event.preventDefault()

      if (pathname === '/') {
        const target = document.querySelector(item.section)
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        router.push(item.href)
      }
    }

    if (closeMenu) {
      setIsOpen(false)
    }
  }

  const isHome = pathname === '/'
  const isAlumni = pathname === '/alumni'
  const desktopTextClasses = (scrolled || (!isHome && !isAlumni) || (isAlumni && isMobile))
    ? 'text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400'
    : 'text-white hover:text-blue-200'

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800'
          : isHome
          ? 'bg-transparent md:bg-transparent'
          : isAlumni
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md md:bg-transparent'
          : 'bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center min-w-0">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 sm:gap-3 min-w-0"
            >
              {logoError ? (
                <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center shadow-md">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
              ) : (
                <div className="flex-shrink-0 h-10 w-24 sm:w-28">
                  <ProgressiveImage
                    src="/images/logos/logo.png"
                    alt="Qena STEM School Logo"
                    wrapperClassName="w-full h-full"
                    className={`object-contain transition-all duration-300 ${
                      scrolled || !isHome
                        ? 'drop-shadow-none'
                        : 'drop-shadow-lg filter brightness-110'
                    }`}
                    disablePlaceholderOverlay
                    onError={() => setLogoError(true)}
                  />
                </div>
              )}
              <span
                className={`truncate text-base sm:text-lg font-semibold transition-colors duration-200 ${
                  scrolled || (!isHome && !isAlumni) || (isAlumni && isMobile)
                    ? 'text-gray-800 dark:text-gray-200'
                    : 'text-white'
                }`}
              >
                Qena STEM School
              </span>
            </motion.div>
          </Link>
            
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              item.isHash ? (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item)}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center space-x-1 transition-colors duration-200 font-medium text-sm lg:text-base ${desktopTextClasses}`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </motion.a>
              ) : (
                <Link key={item.name} href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-1 transition-colors duration-200 font-medium text-sm lg:text-base cursor-pointer ${desktopTextClasses}`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </motion.div>
                </Link>
              )
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className={`transition-colors duration-200 p-2 ${
                scrolled || (!isHome && !isAlumni) || (isAlumni && isMobile)
                  ? 'text-gray-700 dark:text-gray-300'
                  : 'text-white'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-t border-gray-200/50 dark:border-gray-700/50"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item, index) => (
                item.isHash ? (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item, true)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </motion.a>
                ) : (
                  <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)}>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 py-3 px-4 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </motion.div>
                  </Link>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
