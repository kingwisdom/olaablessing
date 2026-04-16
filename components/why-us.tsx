"use client"

import { Award, Clock, Globe, Handshake, Shield, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

const reasons = [
  {
    icon: Shield,
    title: 'Legally Registered',
    description: 'Fully registered with the Corporate Affairs Commission under the Companies and Allied Matters Act, 2020.',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'International trade expertise with partners across multiple continents for seamless cross-border transactions.',
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Award,
    title: 'Multi-Sector Expertise',
    description: 'Diversified experience across 8+ sectors including agriculture, oil & gas, real estate, and logistics.',
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    icon: Handshake,
    title: 'Trusted Partnerships',
    description: 'Building lasting relationships with clients and partners through transparent, ethical business practices.',
    gradient: 'from-orange-400 to-red-500',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'Commitment to meeting deadlines and delivering quality services on schedule, every time.',
    gradient: 'from-indigo-400 to-purple-500',
  },
  {
    icon: TrendingUp,
    title: 'Growth Focused',
    description: 'Strategic advisory services to help your business scale and achieve sustainable growth.',
    gradient: 'from-pink-400 to-rose-500',
  },
]

const stats = [
  { value: '100+', label: 'Satisfied Clients' },
  { value: '50+', label: 'Active Projects' },
  { value: '8+', label: 'Business Sectors' },
  { value: '5+', label: 'Years Experience' },
]

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900" />
      
      {/* Animated Mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, rgba(236, 72, 153, 0.4) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.4) 0%, transparent 50%),
                           radial-gradient(circle at 40% 80%, rgba(34, 211, 238, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 90% 90%, rgba(249, 115, 22, 0.3) 0%, transparent 50%)`,
        }} />
      </div>
      
      {/* Floating orbs */}
      <motion.div 
        className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full blur-3xl opacity-40"
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-40"
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="inline-block bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent font-semibold mb-4 tracking-wider uppercase text-sm">
            Why Partner With Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            A Global Approach for{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Future-Ready
            </span>{' '}
            Business
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Choose OLAABLESSING for reliable, professional business solutions backed by 
            official registration and a track record of excellence.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-2xl backdrop-blur-sm" />
              <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/30 transition-colors" />
              
              <motion.div 
                className="relative p-6"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${reason.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <reason.icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <span className="text-xs text-white/40 font-mono mb-1 block">0{index + 1}</span>
                    <h3 className="font-semibold text-lg text-white mb-2">{reason.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div 
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label} 
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <motion.p 
                className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 bg-clip-text text-transparent mb-2"
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}
              </motion.p>
              <p className="text-white/60 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
