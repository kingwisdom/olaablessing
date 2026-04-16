"use client"

import { Award, BadgeCheck, Building2, FileCheck, Globe, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'

const badges = [
  {
    icon: FileCheck,
    title: 'CAC Registered',
    description: 'Companies & Allied Matters Act 2020',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: ShieldCheck,
    title: 'Stamp Duty Certified',
    description: 'Official Government Certification',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Building2,
    title: 'Nigerian Based',
    description: 'Headquarters in Nigeria',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Globe,
    title: 'Global Operations',
    description: 'International Trade Partners',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Award,
    title: '8+ Sectors',
    description: 'Diversified Business Portfolio',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Business',
    description: 'Registered Since 2021',
    color: 'from-pink-500 to-rose-500',
  },
]

export function TrustBadges() {
  return (
    <section className="py-12 bg-white border-y border-gray-100 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-50/50 via-white to-pink-50/50" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div 
          className="flex flex-wrap justify-center items-center gap-x-8 gap-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {badges.map((badge, index) => (
            <motion.div 
              key={badge.title} 
              className="flex items-center gap-3 group cursor-pointer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <badge.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{badge.title}</p>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
