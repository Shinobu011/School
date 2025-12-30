'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import StaffSection from '@/components/StaffSection'
import Footer from '@/components/Footer'

export default function StaffPage() {
  useEffect(() => {
    // Smooth scrolling for hash links
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement
      if (target.hash) {
        e.preventDefault()
        const element = document.querySelector(target.hash)
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
    }

    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => {
      link.addEventListener('click', handleSmoothScroll)
    })

    return () => {
      links.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll)
      })
    }
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="pt-16">
        <StaffSection />
      </div>
      <Footer />
    </main>
  )
}

