"use client"

import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const highlights = [
  'CAC Registered Company',
  'Multi-Sector Expertise',
  'International Trade Partners',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

const floatVariants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-mesh" />
      
      {/* Animated Blobs */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-purple-pink rounded-full blur-3xl opacity-30 blob"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-teal-blue rounded-full blur-3xl opacity-25 blob"
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-sunset rounded-full blur-3xl opacity-20 blob"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-gradient-purple-pink"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 15}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
      
      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <motion.div 
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Content */}
          <div className="order-2 lg:order-1">
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-gradient-purple-pink text-white px-5 py-2.5 rounded-full text-sm font-medium mb-6 shadow-lg shadow-purple-500/25"
            >
              <Sparkles className="w-4 h-4" />
              Trusted Since 2021
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6"
            >
              Your Gateway to{' '}
              <span className="gradient-text">Global Business</span>{' '}
              <span className="relative inline-block">
                Solutions
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-sunset rounded-full"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
                />
              </span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl"
            >
              OLAABLESSING International Business Solutions Ltd delivers excellence across 
              agriculture, oil &amp; gas, real estate, logistics, and international trade. 
              Partner with us for reliable, professional business services.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 mb-10"
            >
              {highlights.map((item, index) => (
                <motion.div 
                  key={item} 
                  className="flex items-center gap-2 text-sm text-foreground bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
                >
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-purple-pink text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-xl hover:shadow-purple-500/30 hover:scale-105"
              >
                Request a Quote
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#services"
                className="group inline-flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm border-2 border-transparent bg-clip-padding px-8 py-4 rounded-xl font-semibold text-foreground hover:border-purple-500/50 transition-all hover:shadow-lg relative overflow-hidden"
              >
                <span className="relative z-10">Explore Services</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-purple-pink opacity-0 group-hover:opacity-10 transition-opacity"
                />
              </Link>
            </motion.div>
          </div>
          
          {/* Visual */}
          <motion.div 
            className="order-1 lg:order-2 relative"
            variants={floatVariants}
            animate="animate"
          >
            <div className="relative">
              {/* Main Card with gradient border */}
              <motion.div 
                className="relative p-[2px] rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"
                initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <div className="bg-white rounded-3xl p-8 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-purple-pink rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                      <span className="text-white font-bold text-2xl">OB</span>
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl text-foreground">OLAABLESSING</h3>
                      <p className="text-sm text-muted-foreground">International Business Solutions Ltd</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <motion.div 
                      className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100"
                      whileHover={{ scale: 1.02 }}
                    >
                      <p className="text-sm font-medium text-foreground mb-1">Registered Office</p>
                      <p className="text-sm text-muted-foreground">Federal Republic of Nigeria</p>
                    </motion.div>
                    <motion.div 
                      className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-4 border border-teal-100"
                      whileHover={{ scale: 1.02 }}
                    >
                      <p className="text-sm font-medium text-foreground mb-1">Registration</p>
                      <p className="text-sm text-muted-foreground">CAC - Companies Act 2020</p>
                    </motion.div>
                    <div className="grid grid-cols-2 gap-4">
                      <motion.div 
                        className="bg-gradient-purple-pink rounded-xl p-4 text-center text-white shadow-lg shadow-purple-500/20"
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        <p className="text-3xl font-bold">8+</p>
                        <p className="text-xs opacity-90">Business Sectors</p>
                      </motion.div>
                      <motion.div 
                        className="bg-gradient-teal-blue rounded-xl p-4 text-center text-white shadow-lg shadow-teal-500/20"
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        <p className="text-3xl font-bold">5+</p>
                        <p className="text-xs opacity-90">Years Experience</p>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Floating Elements */}
              <motion.div 
                className="absolute -top-4 -right-4 bg-gradient-emerald-teal text-white px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/25 font-semibold text-sm"
                initial={{ opacity: 0, x: 20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.1 }}
              >
                CAC Certified
              </motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 bg-white text-foreground px-5 py-3 rounded-xl shadow-xl border border-gray-100"
                initial={{ opacity: 0, x: -20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-xs text-muted-foreground">Stamp Duty Cert.</p>
                <p className="font-mono text-sm font-bold bg-gradient-purple-pink bg-clip-text text-transparent">2021-9627-23670</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <motion.div 
          className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div 
            className="w-1 h-2 bg-gradient-purple-pink rounded-full"
            animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
