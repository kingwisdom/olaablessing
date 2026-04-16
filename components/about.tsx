"use client"

import { Building2, Globe2, Shield, Users } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const stats = [
  { icon: Building2, value: '2021', label: 'Year Established', color: 'from-purple-500 to-pink-500' },
  { icon: Globe2, value: '8+', label: 'Business Sectors', color: 'from-teal-500 to-blue-500' },
  { icon: Users, value: '100+', label: 'Clients Served', color: 'from-orange-500 to-red-500' },
  { icon: Shield, value: 'CAC', label: 'Certified Company', color: 'from-emerald-500 to-teal-500' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-teal-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full blur-3xl opacity-30" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl -z-10"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              <motion.div 
                className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl -z-10"
                animate={{ rotate: [0, -5, 0, 5, 0] }}
                transition={{ duration: 12, repeat: Infinity }}
              />
              
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20">
                <Image
                  src="/images/company-certificate.jpeg"
                  alt="OLAABLESSING Company Registration Certificate"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/20 to-transparent" />
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 p-6"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-white font-semibold text-lg">Official CAC Registration</p>
                  <p className="text-white/80 text-sm">Companies and Allied Matters Act, 2020</p>
                </motion.div>
              </div>
            </div>
            
            {/* Stats Grid */}
            <motion.div 
              className="grid grid-cols-2 gap-4 mt-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  variants={itemVariants}
                  className="group relative overflow-hidden bg-white rounded-2xl p-5 border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.p 
              className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent font-semibold mb-4 tracking-wider uppercase text-sm"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              About Our Company
            </motion.p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Building Business{' '}
              <span className="gradient-text">Excellence</span>{' '}
              Across Multiple Sectors
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <strong className="text-foreground">OLAABLESSING International Business Solutions Ltd</strong> is a 
                registered Nigerian company established under the Companies and Allied Matters Act, 2020. 
                Our headquarters is situated in Nigeria, with operations spanning across multiple continents.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                We are a diversified conglomerate with expertise spanning agriculture and agro-allied products, 
                general supplies and procurement, real estate development, oil and gas, logistics and transportation, 
                and comprehensive business support services.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Our commitment to excellence, integrity, and client satisfaction has positioned us as a trusted 
                partner for businesses and individuals seeking reliable solutions in international trade, 
                property development, and multi-sector business services.
              </motion.p>
            </div>
            
            <motion.div 
              className="mt-8 p-6 rounded-2xl relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100" />
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-600 to-pink-500" />
              <div className="relative">
                <p className="font-semibold text-foreground mb-2">Corporate Affairs Commission</p>
                <p className="text-sm text-muted-foreground">
                  Certified Extract signed by A. G. Abubakar, Registrar General
                  <br />
                  <span className="font-mono text-purple-600">Registration Date: June 12, 2021</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
