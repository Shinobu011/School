'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import type { CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import ProgressiveImage from './ProgressiveImage'

const GallerySection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState('')
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const galleryImages = [
    {
      id: 1,
      src: '/images/gallery/1.jpg',
      alt: 'Honoring the Spirit of October',
      title: 'STEM Qena celebrating the 6th of October victory.'
    },
    {
      id: 2,
      src: '/images/gallery/2.jpg',
      alt: 'Exploring Beyond the Classroom',
      title: 'G10 students on an educational field trip, discovering real-world applications of science and innovation.'
    },
    {
      id: 3,
      src: '/images/gallery/3.jpg',
      alt: 'Sharing Knowledge and Experience',
      title: 'An external visit from other schools to strengthen collaboration and exchange ideas among students.'
    },
    {
      id: 4,
      src: '/images/gallery/4.jpg',
      alt: 'Practical Learning',
      title: 'Students performing their practical exams, applying scientific concepts through real experiments.'
    },
    {
      id: 5,
      src: '/images/gallery/5.jpg',
      alt: 'Innovating the Future',
      title: 'Students showcasing their Capstone projects, presenting creative solutions to real-world challenges.'
    },
    {
      id: 6,
      src: '/images/gallery/6.jpg',
      alt: 'Innovation Meets Excellence',
      title: 'STEM Qena students proudly competing in the IC-ESI competition organized by IEEE, showcasing creativity and engineering talent.'
    },
  ]

  // Function to start/reset the auto-slide timer
  const startTimer = useCallback(() => {
    // Clear existing interval first
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    // Start new interval
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === galleryImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 4000)
  }, [galleryImages.length])

  // Auto-slide functionality - only start on mount
  useEffect(() => {
    startTimer()
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [startTimer])

  const nextSlide = () => {
    // Clear the current timer immediately and completely
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    // Update index
    const newIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    
    // Start fresh timer after a tiny delay to ensure state update is complete
    setTimeout(() => {
      startTimer()
    }, 10)
  }

  const prevSlide = () => {
    // Clear the current timer immediately and completely
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    // Update index
    const newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    
    // Start fresh timer after a tiny delay to ensure state update is complete
    setTimeout(() => {
      startTimer()
    }, 10)
  }

  const goToSlide = (index: number) => {
    // Clear the current timer immediately and completely
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    // Update index
    setCurrentIndex(index)
    
    // Start fresh timer after a tiny delay to ensure state update is complete
    setTimeout(() => {
      startTimer()
    }, 10)
  }

  const openModal = (imageSrc: string) => {
    setSelectedImage(imageSrc)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedImage('')
  }

  return (
    <section id="gallery" className="py-16 md:py-20 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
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
            <div className="h-1 w-20 bg-green-600 dark:bg-green-500 mx-auto mb-3"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              School <span className="text-green-700 dark:text-green-400">Gallery</span>
            </h2>
            <div className="h-1 w-20 bg-green-600 dark:bg-green-500 mx-auto mt-3"></div>
          </div>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Take a visual journey through our school and see the amazing learning environment we provide
          </p>
        </motion.div>

        {/* Gallery Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative h-80 md:h-[450px] rounded-lg overflow-hidden shadow-lg border border-gray-300 dark:border-gray-600">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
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
                  className="relative w-full h-full cursor-pointer"
                  onClick={() => openModal(image.src)}
                >
                  <ProgressiveImage
                    src={image.src}
                    alt={image.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    wrapperClassName="w-full h-full"
                    className="object-cover"
                    disablePlaceholderOverlay
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: index === currentIndex ? 1 : 0, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="max-w-full pr-2"
                  >
                    <h3 className="text-sm md:text-base font-semibold mb-0.5 text-white drop-shadow-lg line-clamp-1">{image.title}</h3>
                    <p className="text-xs md:text-sm text-white/85 drop-shadow-md line-clamp-2 leading-tight">{image.alt}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}

            {/* Navigation Arrows */}
            <motion.button
              onClick={prevSlide}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 shadow-lg border border-white/20 z-10"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 shadow-lg border border-white/20 z-10"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </motion.button>

            {/* Slide Indicators */}
            <style dangerouslySetInnerHTML={{
              __html: `
                @media (max-width: 639px) {
                  .gallery-slide-indicator {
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
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  type="button"
                  className={`gallery-slide-indicator transition-all duration-300 h-0.5 sm:h-1 w-5 sm:w-8 md:w-12 ${
                    index === currentIndex 
                      ? 'bg-green-600 dark:bg-green-500' 
                      : 'bg-green-600/40 dark:bg-green-500/40 hover:bg-green-600/60 dark:hover:bg-green-500/60'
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

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 mt-6 md:mt-8">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`relative h-20 md:h-24 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-300 shadow-md ${
                  index === currentIndex 
                    ? 'border-green-600 dark:border-green-500 shadow-lg' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-green-500/50'
                }`}
                onClick={() => goToSlide(index)}
              >
                <motion.div
                  className="relative w-full h-full"
                  animate={{
                    opacity: index === currentIndex ? 1 : 0.7
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <ProgressiveImage
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    wrapperClassName="w-full h-full"
                    className="object-cover"
                    disablePlaceholderOverlay
                  />
                </motion.div>
                {index === currentIndex && (
                  <motion.div 
                    className="absolute inset-0 bg-green-600/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-[90vw] max-w-4xl h-[60vh] min-h-[320px]">
                <ProgressiveImage
                  src={selectedImage || galleryImages[0].src}
                  alt="Gallery image"
                  wrapperClassName="w-full h-full"
                  className="object-contain rounded-lg"
                  disablePlaceholderOverlay
                />
              </div>
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default GallerySection

