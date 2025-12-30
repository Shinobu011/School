'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FlaskConical, Microscope, Atom, Beaker, Code, Zap, ChevronLeft, ChevronRight, Image as ImageIcon, Wrench, ExternalLink } from 'lucide-react'
import ProgressiveImage from './ProgressiveImage'

type GalleryImage = {
  src: string
  title?: string
  subtitle?: string
}

type Laboratory = {
  id: number
  name: string
  description: string
  icon: any
  iconImage?: string // For custom image icons like FabLab
  image: string
  features: string[]
  color: string
  images?: GalleryImage[]
}

const LaboratoriesSection = () => {
  const laboratories: Laboratory[] = [
    {
      id: 1,
      name: 'Chemistry Laboratory',
      description: 'State-of-the-art chemistry lab equipped with modern equipment for experiments and research.',
      icon: FlaskConical,
      image: '/images/labs/1.jpeg',
      features: ['Advanced Safety Equipment', 'Modern Analytical Instruments', 'Research-Grade Chemicals'],
      color: 'from-blue-500 to-cyan-500',
      images: [
        {
          src: '/images/labs/2.jpg',
          title: 'Modern Chemical Analysis',
          subtitle: 'Hands-on experimentation with lab devices to identify and quantify compounds.'
        },
        {
          src: '/images/labs/3.jpg',
          title: 'Chemical Harmony',
          subtitle: 'Multiple beakers showcasing balance, reaction, and innovation in the lab.'
        },
        {
          src: '/images/labs/4.jpg',
          title: 'Ventilated Precision',
          subtitle: 'Advanced exhaust systems protecting students during sensitive chemical procedures.'
        }
      ]
    },
    {
      id: 2,
      name: 'Biology Laboratory',
      description: 'Comprehensive biology lab with microscopes and equipment for biological studies.',
      icon: Microscope,
      image: '/images/labs/5.jpeg',
      features: ['High-Power Microscopes', 'Specimen Collection', 'DNA Analysis Tools'],
      color: 'from-green-500 to-emerald-500',
      images: [
        {
          src: '/images/labs/biolab.jpeg',
          title: 'Life in Focus',
          subtitle: 'Biology Lab in Qena STEM School.'
        },
        {
          src: '/images/labs/7.jpeg',
          title: 'Inside the Mind',
          subtitle: 'Brain Structure in human.'
        },
        {
          src: '/images/labs/8.jpeg',
          title: 'The Beating Core',
          subtitle: 'Heart Structure in human.'
        }
      ]
    },
    {
      id: 3,
      name: 'Physics Laboratory',
      description: 'Fully equipped advanced physics lab for experiments in mechanics, electricity, and optics.',
      icon: Atom,
      image: '/images/labs/6.jpeg',
      features: ['Optical Equipment', 'Electronics Workstations', 'Measurement Instruments'],
      color: 'from-purple-500 to-pink-500',
      images: [
        {
          src: '/images/labs/9.jpeg',
          title: 'Forces at Work',
          subtitle: 'Physics Lab in Qena STEM School.'
        }
      ]
    },
    {
      id: 4,
      name: 'Mechanics Laboratory',
      description: 'Hands-on mechanics lab with equipment for studying forces, motion, and mechanical systems.',
      icon: Wrench,
      image: '/images/labs/mechanics.jpeg',
      features: ['Mechanical Tools', 'Measurement Equipment', 'Prototyping Materials'],
      color: 'from-indigo-500 to-blue-500',
      images: [
        {
          src: '/images/labs/10.jpeg',
          title: 'Motion & Matter',
          subtitle: 'Mechanics Lab in Qena STEM School.'
        }
      ]
    },
    {
      id: 5,
      name: 'FabLab',
      description: 'Digital fabrication laboratory equipped with 3D printers, laser cutters, and CNC machines for rapid prototyping.',
      icon: Beaker,
      iconImage: '/images/labs/fablab.png',
      image: '/images/labs/fablab2.jpg',
      features: ['3D Printers', 'Laser Cutters', 'CNC Machines'],
      color: 'from-yellow-500 to-orange-500',
      images: [
        {
          src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop&sig=1',
          title: 'Digital Fabrication',
          subtitle: 'Transforming digital designs into physical prototypes.'
        },
        {
          src: 'https://images.unsplash.com/photo-1603382563356-9c9a1f7f1b36?w=1200&h=800&fit=crop&sig=2',
          title: '3D Printing',
          subtitle: 'Creating complex geometries with additive manufacturing.'
        },
        {
          src: 'https://images.unsplash.com/photo-1581091870622-0ef1d2210b7b?w=1200&h=800&fit=crop&sig=3',
          title: 'Laser Cutting',
          subtitle: 'Precision cutting and engraving with laser technology.'
        },
        {
          src: 'https://images.unsplash.com/photo-1596495578065-9f6a76c66edf?w=1200&h=800&fit=crop&sig=4',
          title: 'CNC Machining',
          subtitle: 'Subtractive manufacturing for precise parts and components.'
        },
        {
          src: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=1200&h=800&fit=crop&sig=5',
          title: 'From CAD to Reality',
          subtitle: 'Bringing digital models to life with advanced fabrication tools.'
        }
      ]
    },
  ]

  const [openLabId, setOpenLabId] = useState<number | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const selectedLab = useMemo(
    () => laboratories.find(l => l.id === openLabId) || null,
    [openLabId, laboratories]
  )

  const galleryImages = useMemo<GalleryImage[]>(() => {
    if (!selectedLab) return []
    if (selectedLab.images && selectedLab.images.length > 0) {
      return selectedLab.images
    }
    return [
      {
        src: selectedLab.image,
        title: selectedLab.name,
        subtitle: selectedLab.description,
      },
    ]
  }, [selectedLab])

  useEffect(() => {
    // reset slider index when opening a lab
    if (openLabId !== null) setCurrentIndex(0)
  }, [openLabId])

  useEffect(() => {
    if (!selectedLab) return
    if (galleryImages.length < 2) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [selectedLab, galleryImages])

  const nextSlide = () => {
    if (galleryImages.length === 0) return
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    if (galleryImages.length === 0) return
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section id="laboratories" className="py-16 md:py-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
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
            <div className="h-1 w-20 bg-blue-700 dark:bg-blue-500 mx-auto mb-3"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Our <span className="text-blue-700 dark:text-blue-400">Laboratories</span>
            </h2>
            <div className="h-1 w-20 bg-blue-700 dark:bg-blue-500 mx-auto mt-3"></div>
          </div>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Explore our state-of-the-art laboratories equipped with modern technology and tools for hands-on learning
          </p>
        </motion.div>

        {/* Laboratories Grid */}
        <div className="space-y-6">
          {/* First Row - 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {laboratories.slice(0, 3).map((lab, index) => {
              const IconComponent = lab.icon
              return (
                <motion.div
                  key={lab.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="group bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 w-full"
                >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <ProgressiveImage
                    src={lab.image}
                    alt={lab.name}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    wrapperClassName="w-full h-full"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    disablePlaceholderOverlay
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <div className={`relative w-12 h-12 bg-gradient-to-r ${lab.color} rounded-lg flex items-center justify-center shadow-lg overflow-hidden`}>
                      {lab.iconImage ? (
                        <ProgressiveImage 
                          src={lab.iconImage} 
                          alt={lab.name}
                          wrapperClassName="w-full h-full"
                          className="object-contain p-1.5"
                          disablePlaceholderOverlay
                        />
                      ) : (
                        <IconComponent className="w-6 h-6 text-white" />
                      )}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white mb-1">{lab.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                    {lab.description}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Key Features</h4>
                    {lab.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${lab.color}`} />
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Gallery Button or Visit Site for FabLab */}
                  <div className="mt-6">
                    {lab.id === 5 ? (
                      <a
                      href="https://fablabqena.com/"
                      className="inline-flex items-center justify-center w-full px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visit Site
                    </a>                    
                    ) : (
                      <button
                        onClick={() => setOpenLabId(lab.id)}
                        className="inline-flex items-center justify-center w-full px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
                      >
                        <ImageIcon className="w-4 h-4 mr-2" />
                        View Gallery
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
          </div>

          {/* Second Row - 2 items centered */}
          {laboratories.length > 3 && (
            <div className="flex flex-wrap justify-center gap-6 lg:gap-6">
              {laboratories.slice(3).map((lab, index) => {
                const IconComponent = lab.icon
                return (
                  <motion.div
                    key={lab.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: (index + 3) * 0.1,
                      type: "spring",
                      stiffness: 100
                    }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    className="group bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                      <ProgressiveImage
                        src={lab.image}
                        alt={lab.name}
                        loading="lazy"
                        wrapperClassName="w-full h-full"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        disablePlaceholderOverlay
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute top-4 right-4">
                        <div className={`relative w-12 h-12 bg-gradient-to-r ${lab.color} rounded-lg flex items-center justify-center shadow-lg overflow-hidden`}>
                          {lab.iconImage ? (
                            <ProgressiveImage 
                              src={lab.iconImage} 
                              alt={lab.name}
                              wrapperClassName="w-full h-full"
                              className="object-contain p-1.5"
                              disablePlaceholderOverlay
                            />
                          ) : (
                            <IconComponent className="w-6 h-6 text-white" />
                          )}
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-xl font-bold text-white mb-1">{lab.name}</h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                        {lab.description}
                      </p>
                      
                      {/* Features */}
                      <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4">
                        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Key Features</h4>
                        {lab.features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + idx * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400"
                          >
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${lab.color}`} />
                            <span>{feature}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Gallery Button or Visit Site for FabLab */}
                      <div className="mt-6">
                        {lab.id === 5 ? (
                          <a
                            href="https://fablabqena.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-full px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Visit Site
                          </a>
                        ) : (
                          <button
                            onClick={() => setOpenLabId(lab.id)}
                            className="inline-flex items-center justify-center w-full px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
                          >
                            <ImageIcon className="w-4 h-4 mr-2" />
                            View Gallery
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal Gallery */}
      <AnimatePresence>
        {openLabId !== null && selectedLab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            aria-modal="true"
            role="dialog"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl bg-white dark:bg-gray-900 rounded-xl shadow-xl overflow-hidden"
            >
              {/* Slider area like HeroSection */}
              <div className="relative w-full aspect-[16/9] bg-black">
                {galleryImages.map((image, index) => (
                  <motion.div
                    key={`${selectedLab.id}-${image.src}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: index === currentIndex ? 1 : 0 }}
                    transition={{ duration: 1.0 }}
                    className="absolute inset-0"
                    style={{ pointerEvents: index === currentIndex ? 'auto' : 'none' }}
                  >
                    <motion.div
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.0 }}
                      className="relative w-full h-full"
                    >
                      <ProgressiveImage
                        src={image.src}
                        alt={image.title || `${selectedLab.name} ${index + 1}`}
                        wrapperClassName="w-full h-full"
                        className="object-cover"
                        disablePlaceholderOverlay
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
                    <div className="absolute inset-0 flex items-center justify-center z-10 px-4 sm:px-6 md:px-8">
                      <AnimatePresence mode="wait">
                        {index === currentIndex && (
                          <motion.div
                            key={`${selectedLab.id}-${index}-caption`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.6 }}
                            className="text-center max-w-3xl mx-auto"
                          >
                            <motion.h3
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2, duration: 0.6 }}
                              className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight"
                            >
                              {image.title || selectedLab.name}
                            </motion.h3>
                            <motion.p
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3, duration: 0.6 }}
                              className="text-sm md:text-base lg:text-lg text-white/90 font-medium"
                            >
                              {image.subtitle || selectedLab.description}
                            </motion.p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ))}
                {/* Arrows */}
                <button
                  onClick={prevSlide}
                  className="hidden md:flex absolute left-4 lg:left-6 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20 shadow-lg z-20 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="hidden md:flex absolute right-4 lg:right-6 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20 shadow-lg z-20 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
                </button>
                {/* Mobile indicator sizing to match HeroSection */}
                <style dangerouslySetInnerHTML={{
                  __html: `
                    @media (max-width: 639px) {
                      .lab-slide-indicator {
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
                {/* Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-2 sm:gap-3 md:gap-4 z-20">
                  {galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      type="button"
                      className={`lab-slide-indicator transition-all duration-300 h-0.5 sm:h-1 w-5 sm:w-8 md:w-12 ${idx === currentIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/70'}`}
                      aria-label={`Go to image ${idx + 1}`}
                      style={{ borderRadius: 0 }}
                    />
                  ))}
                </div>
                {/* Close button */}
                <button
                  onClick={() => setOpenLabId(null)}
                  className="absolute top-3 right-3 md:top-4 md:right-4 z-30 text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm"
                  aria-label="Close gallery"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default LaboratoriesSection

