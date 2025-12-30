'use client'

import { useState, useEffect } from 'react'
import type { CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import ProgressiveImage from './ProgressiveImage'

type University = {
  id: number
  name: string
  icon: string
  acceptedStudents: {
    name: string
    year: string
    major?: string
  }[]
}

const AlumniSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null)

  const gallerySlides = [
    {
      id: 1,
      image: '/images/alumni/24.jpg',
      title: 'Celebrating the Class of 2024',
      subtitle: 'Our proud alumni shaping the future'
    },
    {
      id: 2,
      image: '/images/alumni/gallery2.jpg',
      title: 'Global Achievements',
      subtitle: 'From Qena STEM to international recognition'
    },
    {
      id: 3,
      image: '/images/alumni/gallery3.jpg',
      title: 'Building Tomorrow',
      subtitle: 'Our alumni shaping the future of science and technology'
    }
  ]

  const universities: University[] = [
    {
      id: 1,
      name: 'UH',
      icon: 'https://yocket.com/_ipx/f_webp&q_80&s_140x140/https://d15gkqt2d16c1n.cloudfront.net/images/universities/logos/University_of_Hertfordshire_Logo',
      acceptedStudents: [
        { name: 'Ahmed Mohamed', year: '2020', major: 'Computer Science' },
        { name: 'Sara Ali', year: '2019', major: 'Aerospace Engineering' },
        { name: 'Omar Hassan', year: '2021', major: 'Mechanical Engineering' }
      ]
    },
    {
      id: 2,
      name: 'UPEI',
      icon: 'https://www.nhpeducationconsultants.com/images/university-profile/upei-logo.png',
      acceptedStudents: [
        { name: 'Fatima Ibrahim', year: '2022', major: 'Data Science' },
        { name: 'Mohamed Youssef', year: '2018', major: 'Electrical Engineering' }
      ]
    },
    {
      id: 3,
      name: 'EUE',
      icon: '/images/alumni/eue.png',
      acceptedStudents: [
        { name: 'Nour Mahmoud', year: '2023', major: 'Biomedical Engineering' },
        { name: 'Youssef Ahmed', year: '2021', major: 'Physics' }
      ]
    },
    {
      id: 4,
      name: 'ALA',
      icon: '/images/alumni/ala.jpg',
      acceptedStudents: [
        { name: 'Mariam Hassan', year: '2022', major: 'Chemistry' },
        { name: 'Ali Mohamed', year: '2020', major: 'Mathematics' }
      ]
    },
    {
      id: 5,
      name: 'Minerva',
      icon: 'https://images.seeklogo.com/logo-png/51/1/minerva-university-logo-png_seeklogo-512042.png',
      acceptedStudents: [
        { name: 'Hassan Ali', year: '2023', major: 'Engineering' },
        { name: 'Layla Ahmed', year: '2021', major: 'Biology' }
      ]
    },
    {
      id: 6,
      name: 'Zewail City',
      icon: 'https://images.seeklogo.com/logo-png/45/1/zewail-city-logo-png_seeklogo-454897.png',
      acceptedStudents: [
        { name: 'Kareem Youssef', year: '2022', major: 'Computer Science' }
      ]
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === gallerySlides.length - 1 ? 0 : prevIndex + 1
      )
    }, 6000) // 6 seconds per slide

    return () => clearInterval(interval)
  }, [gallerySlides.length])

  const nextSlide = () => {
    setCurrentIndex(currentIndex === gallerySlides.length - 1 ? 0 : currentIndex + 1)
  }

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? gallerySlides.length - 1 : currentIndex - 1)
  }

  return (
    <section id="alumni" className="py-0 bg-gray-50 dark:bg-gray-800">
      {/* Gallery Section */}
      <div className="relative w-full overflow-hidden pt-16 md:pt-0">
        <div className="relative w-full max-w-6xl mx-auto aspect-[16/9] md:max-w-none md:mx-0 md:h-screen md:px-0 px-4">
          {gallerySlides.map((slide, index) => (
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
                className="relative w-full h-full"
              >
                <ProgressiveImage
                  src={slide.image}
                  alt={slide.title}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  wrapperClassName="w-full h-full"
                  className="object-cover"
                  disablePlaceholderOverlay
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
              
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
                .alumni-slide-indicator {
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
            {gallerySlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                type="button"
                className={`alumni-slide-indicator transition-all duration-300 h-0.5 sm:h-1 w-5 sm:w-8 md:w-12 ${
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
      </div>

      {/* Universities Section */}
      <div className="py-16 md:py-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-block mb-4">
              <div className="h-1 w-20 bg-purple-600 dark:bg-purple-500 mx-auto mb-3"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                University <span className="text-purple-700 dark:text-purple-400">Acceptances</span>
              </h2>
              <div className="h-1 w-20 bg-purple-600 dark:bg-purple-500 mx-auto mt-3"></div>
            </div>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Click on a university to see our alumni who were accepted
            </p>
          </motion.div>

          {/* Universities Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {universities.map((university, index) => (
              <motion.div
                key={university.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedUniversity(university)}
                className="group cursor-pointer bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center aspect-square"
              >
                <div className="relative w-full h-full max-h-20 flex items-center justify-center mb-3">
                  <ProgressiveImage
                    src={university.icon}
                    alt={university.name}
                    loading="lazy"
                    wrapperClassName="w-full h-full"
                    className="object-contain transition-transform duration-300 group-hover:scale-110"
                    placeholderClassName="bg-gray-100 dark:bg-gray-800"
                  />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white text-center mt-auto">
                  {university.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* University Modal */}
      <AnimatePresence>
        {selectedUniversity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setSelectedUniversity(null)}
            aria-modal="true"
            role="dialog"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 dark:from-purple-700 dark:to-purple-900 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative w-12 h-12 bg-white rounded-lg p-2">
                      <ProgressiveImage
                        src={selectedUniversity.icon}
                        alt={selectedUniversity.name}
                        wrapperClassName="w-full h-full"
                        className="object-contain"
                        placeholderClassName="bg-gray-100"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {selectedUniversity.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedUniversity(null)}
                    className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white/10 rounded-lg"
                    aria-label="Close modal"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Accepted Students ({selectedUniversity.acceptedStudents.length})
                </h4>
                <div className="space-y-3">
                  {selectedUniversity.acceptedStudents.map((student, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {student.name}
                        </p>
                        {student.major && (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {student.major}
                          </p>
                        )}
                      </div>
                      <span className="text-sm font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                        {student.year}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default AlumniSection
