import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { 
  Fuel, 
  CheckCircle, 
  ArrowRight, 
  Truck, 
  Factory, 
  Droplets,
  Shield,
  Globe,
  Clock,
  Phone
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Oil & Gas Services | OLAABLESSING International Business Solutions',
  description: 'Comprehensive oil and gas services including petroleum import/export, filling stations, gas distribution, and energy consulting in Nigeria.',
}

const services = [
  {
    icon: Droplets,
    title: 'Petroleum Import & Export',
    description: 'Import and export of downstream and crude oil products to meet your energy needs.'
  },
  {
    icon: Factory,
    title: 'Filling Station Operations',
    description: 'Development and management of fuel retail stations across Nigeria.'
  },
  {
    icon: Truck,
    title: 'Product Distribution',
    description: 'Reliable distribution of diesel, petrol, and gas products nationwide.'
  },
  {
    icon: Fuel,
    title: 'Independent Marketing',
    description: 'Licensed independent petroleum marketing services for bulk buyers.'
  }
]

const benefits = [
  'CAC registered petroleum marketer',
  'Nationwide distribution network',
  'Competitive wholesale pricing',
  'Reliable supply chain',
  '24/7 operations support',
  'Quality assurance guaranteed'
]

export default function OilGasPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-foreground to-foreground/90 text-background overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.5)_100%)]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Fuel className="h-4 w-4" />
                Oil & Gas Division
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Powering Nigeria&apos;s Energy Future
              </h1>
              
              <p className="text-lg text-background/80 leading-relaxed mb-8">
                From petroleum importation to filling station operations, we deliver 
                comprehensive oil and gas solutions backed by industry expertise and 
                regulatory compliance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-all"
                >
                  Request Quote
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="tel:+2348000000000"
                  className="inline-flex items-center justify-center gap-2 border-2 border-background/30 text-background px-8 py-4 rounded-lg font-semibold hover:bg-background/10 transition-all"
                >
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="bg-background/10 backdrop-blur rounded-2xl p-8 border border-background/20">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Shield, label: 'Licensed Operator' },
                    { icon: Globe, label: 'National Coverage' },
                    { icon: Clock, label: '24/7 Support' },
                    { icon: Fuel, label: 'Quality Products' },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
                        <item.icon className="h-6 w-6 text-secondary-foreground" />
                      </div>
                      <p className="text-sm font-medium">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-semibold mb-4 tracking-wider uppercase text-sm">Our Services</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Comprehensive Oil & Gas Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div 
                key={service.title}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold mb-4 tracking-wider uppercase text-sm">Why Choose Us</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Your Trusted Energy Partner
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                With official CAC registration and compliance with petroleum regulations, 
                OLAABLESSING provides reliable oil and gas services you can count on.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="font-semibold text-xl text-foreground mb-6">Get Started Today</h3>
              <p className="text-muted-foreground mb-6">
                Ready to discuss your petroleum supply needs? Our team is here to help.
              </p>
              <div className="space-y-4">
                <Link
                  href="/quote"
                  className="block w-full text-center bg-primary text-primary-foreground px-6 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Request a Quote
                </Link>
                <a
                  href="mailto:oilgas@olaablessing.com"
                  className="block w-full text-center border border-border text-foreground px-6 py-4 rounded-lg font-semibold hover:bg-muted transition-colors"
                >
                  Email: oilgas@olaablessing.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Power Your Business With Quality Petroleum Products
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Contact us today for competitive pricing and reliable supply.
          </p>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-all"
          >
            Get Your Quote Now
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
