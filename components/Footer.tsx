'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa'
import { Mail, Phone, MapPin, GraduationCap } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import ProgressiveImage from './ProgressiveImage'

const Footer = () => {
  const [logoError, setLogoError] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (pathname !== '/') {
      e.preventDefault()
      router.push(`/${hash}`)
    } else {
      e.preventDefault()
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 border-t-4 border-blue-700 dark:border-blue-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              {logoError ? (
                <div className="w-10 h-10 bg-blue-700 dark:bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
              ) : (
                <div className="h-10 w-40 max-w-xs">
                  <ProgressiveImage
                    src="/images/logos/logo.png"
                    alt="Qena STEM School Logo"
                    wrapperClassName="w-full h-full"
                    className="object-contain"
                    disablePlaceholderOverlay
                    onError={() => setLogoError(true)}
                  />
                </div>
              )}
              <h3 className="text-2xl font-bold">Qena STEM School</h3>
            </div>
            <p className="text-gray-300 dark:text-gray-400 mb-4 text-sm leading-relaxed">
              Empowering the next generation of innovators, scientists, and leaders through excellence in STEM education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-gray-700 dark:border-gray-800 pb-2">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <a 
                  href="/#laboratories" 
                  onClick={(e) => handleHashClick(e, '#laboratories')}
                  className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Laboratories
                </a>
              </li>
              <li>
                <a 
                  href="/#gallery" 
                  onClick={(e) => handleHashClick(e, '#gallery')}
                  className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Gallery
                </a>
              </li>
              <li>
                <Link href="/awards" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm">
                  Awards
                </Link>
              </li>
              <li>
                <Link href="/alumni" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm">
                  Alumni
                </Link>
              </li>
              <li>
                <Link href="/staff" className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm">
                  Staff
                </Link>
              </li>
              <li>
                <a 
                  href="/#clubs" 
                  onClick={(e) => handleHashClick(e, '#clubs')}
                  className="text-gray-300 dark:text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Clubs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-gray-700 dark:border-gray-800 pb-2">Contact</h4>
            <div className="space-y-3 text-gray-300 dark:text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 flex-shrink-0 self-center" />
                <span className="leading-tight">Qena, New Qena City, Egypt</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0 self-center" />
                <span className="leading-tight">qenasch@stemqena.moe.edu.eg</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0 self-center" />
                <span className="leading-tight">+20 111 986 7797</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-gray-700 dark:border-gray-800 pb-2">Follow Us</h4>
            <div className="flex flex-wrap gap-3">
              <motion.a
                href="https://www.facebook.com/QenaSTEMSchool/"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors shadow-md"
              >
                <FaFacebook className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 dark:border-gray-900 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-gray-400 dark:text-gray-500 text-sm">
            <span>&copy; 2025 Qena STEM School. All rights reserved.</span>
            <span className="hidden md:inline">•</span>
            <a 
              href="https://wa.me/201153106449" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Made by Yousef gaber
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

