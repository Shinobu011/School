'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import ProgressiveImage from './ProgressiveImage'
import type { CSSProperties } from 'react'

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const heroSlides = [
    {
      id: 1,
      image: '/images/HeroSection/school1.jpg',
      mobileImage: '/images/HeroSection/school1-mobile.jpg', // Add mobile image path
      title: 'Welcome to Qena STEM School',
      subtitle: 'Where knowledge begins and dreams take shape'
    },
    {
      id: 2,
      image: '/images/HeroSection/housing.jpeg',
      mobileImage: '/images/HeroSection/housing-mobile.jpg', // Add mobile image path
      title: 'A place we call home',
      subtitle: 'Where comfort, friendship, and learning come together'
    },
    {
      id: 3,
      image: '/images/HeroSection/students.png',
      mobileImage: '/images/HeroSection/students-mobile.jpg', // Add mobile image path
      title: 'A new day of learning begins',
      subtitle: 'Students united in purpose, ready to shine'
    }
  ]

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === heroSlides.length - 1 ? 0 : prevIndex + 1
      )
    }, 6000) // 6 seconds per slide

    return () => clearInterval(interval)
  }, [heroSlides.length])

  const nextSlide = () => {
    setCurrentIndex(currentIndex === heroSlides.length - 1 ? 0 : currentIndex + 1)
  }

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? heroSlides.length - 1 : currentIndex - 1)
  }

  return (
    <section id="home" className="relative w-full overflow-hidden">
      {/* Background Image Slider */}
      <div className="relative w-full h-[90vh] min-h-[600px] md:aspect-video md:h-screen">
        {heroSlides.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentIndex ? 1 : 0 }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
            style={{ pointerEvents: index === currentIndex ? 'auto' : 'none' }}
          >
            <motion.div
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="w-full h-full"
            >
              <ProgressiveImage
                src={isMobile && slide.mobileImage ? slide.mobileImage : slide.image}
                alt={slide.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                wrapperClassName="w-full h-full"
                className="object-cover"
                disablePlaceholderOverlay
              />
            </motion.div>
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
            
            {/* Carousel Caption - modern centered design */}
            <div className="absolute inset-0 flex items-center justify-center z-10 px-4 sm:px-6 md:px-8">
              <AnimatePresence mode="wait">
                {index === currentIndex && (
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="text-center max-w-4xl mx-auto"
                  >
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 md:mb-5 leading-tight"
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 font-medium"
                    >
                      {slide.subtitle}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
        
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="hidden md:flex absolute left-4 lg:left-8 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20 shadow-lg z-20 hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="hidden md:flex absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20 shadow-lg z-20 hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Slide Indicators */}
        <style dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 639px) {
              .hero-slide-indicator {
                width: 20px !important;
                height: 2px !important;
                min-width: 20px !important;
                max-width: 20px !important;
                min-height: 2px !important;
                max-height: 2px !important;
                padding: 0 !important;
                margin: 0 !important;
                line-height: 0 !important;
                font-size: 0 !important;
                border-radius: 0 !important;
              }
            }
          `
        }} />
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-2 sm:gap-3 md:gap-4 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              type="button"
              className={`hero-slide-indicator transition-all duration-300 h-0.5 sm:h-1 w-5 sm:w-8 md:w-12 ${
                index === currentIndex 
                  ? 'bg-white' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              style={{
                padding: 0,
                margin: 0,
                lineHeight: 0,
                fontSize: 0,
                boxSizing: 'border-box',
                borderRadius: 0
              } as CSSProperties}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
