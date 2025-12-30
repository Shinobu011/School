'use client'

import { motion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import ProgressiveImage from './ProgressiveImage'

const StaffSection = () => {
  const staffMembers = [
    {
      id: 1,
      name: 'Dr. Ahmed Abdellatif',
      position: 'Principal',
      email: 'qenasch@stemqena.moe.edu.eg',
      phone: '+20 111 986 7797',
      image: '/images/staff/principal.jpg',
      bio: 'Serving as the principal since 2025, Dr. Ahmed has led the school with a focus on academic excellence, innovation, and holistic student development.'
    },
    {
      id: 2,
      name: 'Dr. Mohamed Saeed',
      position: 'Vice Principal',
      email: 'qenadepty@stemqena.moe.edu.eg',
      phone: '+20 106 677 0024',
      image: '/images/staff/vice_principal.jpg',
      bio: 'Dr. Mohamed Saeed has served as Vice Principal since 2025, supporting academic leadership and fostering a collaborative, student-centered school environment.'
    },
    {
      id: 3,
      name: 'Mr. Omar Fathy',
      position: 'Housing Manager',
      email: 'info@careserviceseg.com',
      phone: '+20 109 989 8188',
      image: '/images/staff/housing.png',
      bio: 'Serving as Housing Manager since 2020, Mr. Omar Fathy oversees student residences, ensuring a safe, comfortable, and supportive living environment.'
    }
  ]

  return (
    <section id="staff" className="py-16 md:py-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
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
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-3"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Our <span className="text-blue-700 dark:text-blue-400">Staff</span>
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mt-3"></div>
          </div>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Meet our dedicated team of educators and administrators committed to student success
          </p>
        </motion.div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {staffMembers.map((member, index) => (
            <motion.div
              key={member.id}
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
              className="group bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                <ProgressiveImage
                  src={member.image}
                  alt={member.name}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  wrapperClassName="w-full h-full"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  disablePlaceholderOverlay
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-sm text-white/90">{member.position}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {member.bio}
                </p>

                {/* Contact */}
                <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                    <a 
                      href={`mailto:${member.email}`}
                      className="text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      {member.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                    <a 
                      href={`tel:${member.phone}`}
                      className="text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      {member.phone}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StaffSection

