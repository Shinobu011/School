'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProgressiveImage from './ProgressiveImage'

const ClubsSection = () => {
  const clubs = [
    {
      id: 1,
      name: 'Hack Club',
      description: 'A community for students to learn, build, share tech, and make awesome projects.',
      image: '/images/clubs/hackclub.jpg',
      color: 'from-orange-500 to-red-500',
      activities: ['Events', 'Workshops', 'Competitions'],
      link: 'https://www.facebook.com/profile.php?id=61580105353015&locale=ar_AR' // Add your link here
    },
    {
      id: 2,
      name: 'Qena Student Club',
      description: 'A hub for curious minds to explore STEM fields.',
      image: '/images/clubs/qsc.png',
      color: 'from-blue-500 to-indigo-500',
      activities: ['Admissions', 'Academics', 'Workshops'],
      link: 'https://www.facebook.com/profile.php?id=61556658005203&locale=ar_AR' // Add your link here
    },
    {
      id: 3,
      name: 'Math & Physics Club',
      description: 'Exploring the wonders of numbers, formulas, and the laws of the universe.',
      image: '/images/clubs/mathandphysics.jpg',
      color: 'from-green-500 to-emerald-500',
      activities: ['Problem-Solving', 'Physics', 'Math'],
      link: 'https://chat.whatsapp.com/Es2p0mN7YmH2GLttbtlgxR?mode=wwt' // Add your link here
    }
  ]

  return (
    <section id="clubs" className="py-16 md:py-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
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
            <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto mb-3"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Student <span className="text-indigo-700 dark:text-indigo-400">Clubs</span>
            </h2>
            <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto mt-3"></div>
          </div>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Join our diverse range of clubs and explore your interests beyond the classroom
          </p>
        </motion.div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club, index) => {
            return (
              <motion.div
                key={club.id}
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
                className="group bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <ProgressiveImage
                    src={club.image}
                    alt={club.name}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    wrapperClassName="w-full h-full"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    disablePlaceholderOverlay
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-base font-bold text-white mb-1">{club.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed text-sm">
                    {club.description}
                  </p>
                  
                  {/* Activities */}
                  <div className="mb-3 border-t border-gray-200 dark:border-gray-700 pt-3">
                    <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Activities</h4>
                    <div className="flex flex-wrap gap-2">
                      {club.activities.map((activity, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded border border-gray-200 dark:border-gray-700"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Join Button */}
                  <motion.a
                    href={club.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full bg-gradient-to-r ${club.color} text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all duration-300 text-sm cursor-pointer`}
                  >
                    <span>Join Club</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ClubsSection

