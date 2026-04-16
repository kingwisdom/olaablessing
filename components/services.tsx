"use client"

import { useState } from 'react'
import { 
  Wheat, 
  Building, 
  Fuel, 
  Truck, 
  ShoppingCart, 
  Briefcase,
  Car,
  Lightbulb,
  ArrowRight,
  Plus
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  {
    id: 'agriculture',
    icon: Wheat,
    title: 'Agriculture & Agro-Allied',
    shortDesc: 'Export and distribution of agricultural products',
    fullDesc: 'Comprehensive agricultural services including exportation and distribution of agro-allied products, large-scale agriculture services, mixed farming, poultry, food processing, crop farming, commerce, industry distribution, and farm products supply.',
    gradient: 'from-emerald-500 to-teal-500',
    bgGradient: 'from-emerald-50 to-teal-50',
    features: [
      'Large-scale farming operations',
      'Poultry and livestock',
      'Food processing',
      'Agricultural exports',
      'Farm products distribution',
      'Raw materials supply'
    ]
  },
  {
    id: 'general-supplies',
    icon: ShoppingCart,
    title: 'General Supplies & Procurement',
    shortDesc: 'End-to-end procurement and trading services',
    fullDesc: 'Complete procurement solutions including importation, exportation, general contracting, commission agency, distribution, international trade, warehousing, manufacturing, and wholesale & retail supplies of all kinds of goods.',
    gradient: 'from-purple-500 to-pink-500',
    bgGradient: 'from-purple-50 to-pink-50',
    features: [
      'Import/Export services',
      'General contracting',
      'Warehousing solutions',
      'Wholesale & retail',
      'Manufacturing partnerships',
      'International trade'
    ]
  },
  {
    id: 'real-estate',
    icon: Building,
    title: 'Real Estate & Property',
    shortDesc: 'Complete property development and management',
    fullDesc: 'Full-service real estate operations including property development, commission agency, real estate agency, letting, buying and selling of properties, maintenance, and management of housing estates, office blocks, and factories.',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    features: [
      'Property development',
      'Real estate agency',
      'Property management',
      'Estate development',
      'Commercial properties',
      'Industrial facilities'
    ]
  },
  {
    id: 'oil-gas',
    icon: Fuel,
    title: 'Oil & Gas',
    shortDesc: 'Petroleum products and energy solutions',
    fullDesc: 'Comprehensive petroleum services including import/export of downstream and crude oil, independent petroleum marketing, filling stations, oil exploration, refineries, and distribution of diesel, petrol, and gas.',
    gradient: 'from-orange-500 to-red-500',
    bgGradient: 'from-orange-50 to-red-50',
    features: [
      'Petroleum importation',
      'Filling station operations',
      'Oil marketing',
      'Gas distribution',
      'Energy consulting',
      'Oil field services'
    ]
  },
  {
    id: 'logistics',
    icon: Truck,
    title: 'Logistics & Transportation',
    shortDesc: 'Road transportation and haulage services',
    fullDesc: 'Complete logistics solutions including road transportation, haulage, packaging and removal of goods, car hire services, automobile sales and spare parts, charters of road vehicles, and carrier services.',
    gradient: 'from-indigo-500 to-purple-500',
    bgGradient: 'from-indigo-50 to-purple-50',
    features: [
      'Road transportation',
      'Haulage services',
      'Car hire',
      'Automobile sales',
      'Spare parts supply',
      'Courier services'
    ]
  },
  {
    id: 'auto-beauty',
    icon: Car,
    title: 'Auto Sales & Services',
    shortDesc: 'Vehicle importation and beauty services',
    fullDesc: 'Diversified services including auto sales and importation, logistics, beauty services, courier services, haulage, road transportation, and comprehensive procurement services.',
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-50 to-rose-50',
    features: [
      'Vehicle importation',
      'Auto sales',
      'Beauty services',
      'Courier operations',
      'Procurement',
      'Service delivery'
    ]
  },
  {
    id: 'business-support',
    icon: Briefcase,
    title: 'Business Support Services',
    shortDesc: 'Advisory and consultancy solutions',
    fullDesc: 'Professional business services including business advisory, working capital consultation, feasibility studies, seminars, symposia, conferences, and workshops for individuals and organizations.',
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-50 to-orange-50',
    features: [
      'Business advisory',
      'Feasibility studies',
      'Working capital consultation',
      'Corporate training',
      'Seminars & workshops',
      'Strategic planning'
    ]
  },
  {
    id: 'events',
    icon: Lightbulb,
    title: 'Events & Conferences',
    shortDesc: 'Professional event organization',
    fullDesc: 'Expert event management services including organizing seminars, symposia, conferences, and workshops for individuals and organizations across various industries.',
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-50 to-purple-50',
    features: [
      'Conference organization',
      'Seminar planning',
      'Workshop facilitation',
      'Corporate events',
      'Industry symposia',
      'Training programs'
    ]
  }
]

export function Services() {
  const [expandedService, setExpandedService] = useState<string | null>(null)

  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />
      
      {/* Decorative blobs */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full blur-3xl opacity-40" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent font-semibold mb-4 tracking-wider uppercase text-sm">
            What We Do
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Collection of{' '}
            <span className="gradient-text">Business Services</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our comprehensive range of services spans various sectors, helping businesses and individuals 
            achieve their goals through professional, reliable solutions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative bg-white rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden`}
              whileHover={{ y: -8 }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative p-6">
                <motion.div 
                  className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <service.icon className="h-7 w-7 text-white" />
                </motion.div>
                
                <h3 className="font-semibold text-lg text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.shortDesc}</p>
                
                <button
                  onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                  className={`inline-flex items-center gap-2 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent text-sm font-semibold hover:gap-3 transition-all`}
                >
                  {expandedService === service.id ? 'Show less' : 'Read more'}
                  <Plus className={`h-4 w-4 text-purple-500 transition-transform ${expandedService === service.id ? 'rotate-45' : ''}`} />
                </button>
              </div>
              
              <AnimatePresence>
                {expandedService === service.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative px-6 pb-6 border-t border-gray-100 pt-4"
                  >
                    <p className="text-sm text-muted-foreground mb-4">{service.fullDesc}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <motion.li 
                          key={feature} 
                          className="flex items-center gap-2 text-sm text-foreground"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <ArrowRight className={`h-3 w-3 flex-shrink-0 bg-gradient-to-r ${service.gradient} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text' }} />
                          <span className="text-purple-600">
                            <ArrowRight className="h-3 w-3" />
                          </span>
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-6">Need a customized solution for your business?</p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discuss Your Requirements
            <ArrowRight className="h-5 w-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
