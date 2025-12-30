'use client'

import { motion } from 'framer-motion'
import { Trophy, Award, Medal, Star, TrendingUp, Target } from 'lucide-react'

const AwardsSection = () => {
  const awards = [
    {
      id: 1,
      title: 'National Science Fair Winner',
      year: '2024',
      description: 'First place in the National Science Fair for innovative research project',
      icon: Trophy,
      color: 'from-yellow-400 to-orange-500',
      category: 'Science'
    },
    {
      id: 2,
      title: 'Robotics Competition Champions',
      year: '2023',
      description: 'Won the regional robotics competition with outstanding performance',
      icon: Award,
      color: 'from-blue-400 to-cyan-500',
      category: 'Technology'
    },
    {
      id: 3,
      title: 'Mathematics Olympiad Gold',
      year: '2024',
      description: 'Multiple students achieved gold medals in the Mathematics Olympiad',
      icon: Medal,
      color: 'from-purple-400 to-pink-500',
      category: 'Mathematics'
    },
    {
      id: 4,
      title: 'Engineering Excellence Award',
      year: '2023',
      description: 'Recognized for outstanding engineering projects and innovation',
      icon: Star,
      color: 'from-green-400 to-emerald-500',
      category: 'Engineering'
    },
    {
      id: 5,
      title: 'Best STEM School',
      year: '2024',
      description: 'Awarded Best STEM School in the region for academic excellence',
      icon: TrendingUp,
      color: 'from-indigo-400 to-blue-500',
      category: 'Overall'
    },
    {
      id: 6,
      title: 'Innovation Challenge Winner',
      year: '2023',
      description: 'First place in the National Innovation Challenge',
      icon: Target,
      color: 'from-red-400 to-rose-500',
      category: 'Innovation'
    },
  ]

  const stats = [
    { number: '50+', label: 'Awards Won', icon: Trophy },
    { number: '200+', label: 'Competitions', icon: Target },
    { number: '95%', label: 'Success Rate', icon: TrendingUp },
    { number: '15+', label: 'Years Excellence', icon: Star },
  ]

  return (
    <section id="awards" className="py-16 md:py-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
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
            <div className="h-1 w-20 bg-yellow-500 dark:bg-yellow-400 mx-auto mb-3"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Our <span className="text-yellow-600 dark:text-yellow-400">Awards</span>
            </h2>
            <div className="h-1 w-20 bg-yellow-500 dark:bg-yellow-400 mx-auto mt-3"></div>
          </div>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Celebrating excellence and achievements in STEM education and competitions
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <IconComponent className="w-8 h-8 mx-auto mb-3" />
                <div className="text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, index) => {
            const IconComponent = award.icon
            return (
              <motion.div
                key={award.id}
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
                className="group bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-blue-600 dark:border-blue-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-r ${award.color} rounded-lg flex items-center justify-center shadow-md`}>
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded border border-gray-200 dark:border-gray-700">
                    {award.year}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {award.title}
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {award.description}
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded border border-blue-200 dark:border-blue-800">
                    {award.category}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AwardsSection

