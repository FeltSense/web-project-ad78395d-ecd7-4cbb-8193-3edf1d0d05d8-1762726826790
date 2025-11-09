'use client';

import { Briefcase, Target, TrendingUp, Users, Shield, Zap } from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'Business Consulting',
    description: 'Strategic guidance to optimize operations, increase efficiency, and drive sustainable growth for your organization.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Target,
    title: 'Strategic Planning',
    description: 'Comprehensive planning services to align your business goals with actionable strategies and measurable outcomes.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: TrendingUp,
    title: 'Growth Solutions',
    description: 'Data-driven approaches to scale your business, expand market reach, and maximize revenue potential.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Users,
    title: 'Team Development',
    description: 'Build high-performing teams through leadership training, skill development, and organizational culture enhancement.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Identify, assess, and mitigate business risks to protect your assets and ensure long-term stability.',
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Zap,
    title: 'Digital Transformation',
    description: 'Modernize your operations with cutting-edge technology solutions and digital innovation strategies.',
    color: 'from-cyan-500 to-cyan-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-serif text-5xl lg:text-6xl font-bold text-slate-900 mt-4 mb-6">
            Professional Solutions for Every Challenge
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            We offer comprehensive services designed to address your unique business needs and drive measurable results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
              >
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center mt-6 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors"
                >
                  Learn more
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6">Don't see what you're looking for?</p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all hover:shadow-xl transform hover:scale-105"
          >
            Discuss Custom Solutions
          </a>
        </div>
      </div>
    </section>
  );
}