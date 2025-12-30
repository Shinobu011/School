'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Award } from 'lucide-react'
import ProgressiveImage from './ProgressiveImage'

const OverviewSection = () => {
  const [usaidLogoError, setUsaidLogoError] = useState(false)
  return (
    <section id="overview" className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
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
            <div className="h-1 w-20 bg-blue-700 mx-auto mb-3"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              School <span className="text-blue-700">Overview</span>
            </h2>
            <div className="h-1 w-20 bg-blue-700 mx-auto mt-3"></div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Main Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
                Ranked among Egypt's leading high schools, <strong className="text-blue-700">STEM High School for Boys – Qena</strong> was established as part of the national STEM schools initiative, a collaboration between the <strong className="text-blue-700">U.S. Agency for International Development (USAID)</strong>, <strong className="text-blue-700">World Learning</strong>, and the <strong className="text-blue-700">ECASE Project</strong> to support the Ministry of Education in expanding STEM education across Egypt. Designed to nurture exceptional talent in <strong className="text-blue-700">science, technology, engineering, and mathematics</strong>, the school provides an innovative learning environment for high-achieving students who show strong academic potential.
              </p>

              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
                Guided by highly qualified educators and mentors, Qena STEM School emphasizes <strong className="text-blue-700">critical thinking</strong>, <strong className="text-blue-700">scientific research</strong>, <strong className="text-blue-700">problem solving</strong>, <strong className="text-blue-700">innovation</strong>, and <strong className="text-blue-700">social responsibility</strong> skills that prepare students to become the next generation of Egypt's scientific leaders and innovators.
              </p>

              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                As one of the first STEM schools established in Upper Egypt, Qena STEM School serves students from <strong className="text-blue-700">Qena</strong>, <strong className="text-blue-700">Luxor</strong>, <strong className="text-blue-700">Aswan</strong>, <strong className="text-blue-700">Sohag</strong>, and neighboring governorates, offering them access to advanced laboratories, project-based learning, and a curriculum that integrates real-world challenges with national development priorities.
              </p>
            </div>
          </motion.div>

          {/* Sidebar with Partners/Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Partners Section */}
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Award className="w-6 h-6 text-blue-700" />
                <span>Partners</span>
              </h3>
              <div className="space-y-4">
                {/* USAID Logo */}
                <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
                  {usaidLogoError ? (
                    <span className="text-sm text-gray-500">USAID</span>
                  ) : (
                    <div className="h-16 w-40">
                      <ProgressiveImage
                        src="/images/logos/usaid.jpg"
                        alt="USAID Logo"
                        wrapperClassName="w-full h-full"
                        className="object-contain"
                        disablePlaceholderOverlay
                        onError={() => setUsaidLogoError(true)}
                      />
                    </div>
                  )}
                </div>
                <div className="text-sm text-gray-600 space-y-2">
                  <p className="font-semibold text-gray-900">Collaborating Organizations:</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>U.S. Agency for International Development (USAID)</li>
                    <li>World Learning</li>
                    <li>ECASE Project</li>
                    <li>Ministry of Education</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <BookOpen className="w-6 h-6 text-blue-700" />
                <span>Focus Areas</span>
              </h3>
              <div className="space-y-3">
                {[
                  'Critical Thinking',
                  'Scientific Research',
                  'Problem Solving',
                  'Innovation'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-2 text-sm text-gray-700"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-700" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default OverviewSection

