"use client"

import { motion } from 'framer-motion'

const services = [
  { name: 'AGRICULTURE', color: 'from-emerald-500 to-teal-500' },
  { name: 'OIL & GAS', color: 'from-orange-500 to-red-500' },
  { name: 'REAL ESTATE', color: 'from-blue-500 to-cyan-500' },
  { name: 'LOGISTICS', color: 'from-purple-500 to-pink-500' },
  { name: 'IMPORT/EXPORT', color: 'from-indigo-500 to-purple-500' },
  { name: 'CONSULTING', color: 'from-pink-500 to-rose-500' },
  { name: 'PROCUREMENT', color: 'from-amber-500 to-orange-500' },
  { name: 'TRANSPORTATION', color: 'from-teal-500 to-blue-500' },
]

export function ServicesMarquee() {
  return (
    <div className="py-6 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 overflow-hidden relative">
      {/* Animated background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: '200% 200%' }}
      />
      
      <div className="relative flex overflow-hidden">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...services, ...services, ...services, ...services].map((service, index) => (
            <span
              key={index}
              className="inline-flex items-center mx-6"
            >
              <span className="text-white font-bold tracking-wider text-sm md:text-base px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                {service.name}
              </span>
              <span className={`ml-6 w-3 h-3 bg-gradient-to-r ${service.color} rounded-full shadow-lg`} />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
