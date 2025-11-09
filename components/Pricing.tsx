'use client';

import { Check, Shield, Zap, Award } from 'lucide-react';

export default function Pricing() {
  const features = [
    'Comprehensive business analysis',
    'Custom strategy development',
    'Dedicated account manager',
    'Monthly progress reports',
    'Unlimited email support',
    'Priority phone support',
    'Quarterly business reviews',
    'Access to exclusive resources',
  ];

  const trustIndicators = [
    { icon: Shield, text: 'Secure Payment Processing' },
    { icon: Zap, text: 'Instant Access' },
    { icon: Award, text: 'Money-Back Guarantee' },
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Simple Pricing</span>
          <h2 className="font-serif text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Invest in Your Success
          </h2>
          <p className="text-xl text-slate-300 leading-relaxed">
            Get started with our comprehensive professional services package designed to deliver exceptional results.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left Side - Pricing */}
              <div className="p-12 bg-gradient-to-br from-blue-50 to-white">
                <div className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold mb-6">
                  Most Popular
                </div>
                
                <h3 className="font-serif text-3xl font-bold text-slate-900 mb-4">
                  Professional Package
                </h3>
                
                <div className="mb-8">
                  <div className="flex items-baseline">
                    <span className="text-6xl font-bold text-slate-900">$29</span>
                    <span className="text-slate-600 ml-2">/month</span>
                  </div>
                  <p className="text-slate-600 mt-2">Billed monthly, cancel anytime</p>
                </div>

                <a
                  href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 bg-blue-900 text-white text-center rounded-xl font-semibold hover:bg-blue-800 transition-all hover:shadow-xl transform hover:scale-105 mb-6"
                >
                  Get Started Now
                </a>

                {/* Trust Indicators */}
                <div className="space-y-3 pt-6 border-t border-slate-200">
                  {trustIndicators.map((indicator, index) => {
                    const Icon = indicator.icon;
                    return (
                      <div key={index} className="flex items-center space-x-3 text-slate-700">
                        <Icon className="w-5 h-5 text-blue-600" />
                        <span className="text-sm">{indicator.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Side - Features */}
              <div className="p-12 bg-white">
                <h4 className="font-bold text-xl text-slate-900 mb-6">Everything you need:</h4>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-slate-300 mb-4">Need a custom solution for your enterprise?</p>
            <a
              href="#contact"
              className="inline-block text-blue-400 font-semibold hover:text-blue-300 transition-colors"
            >
              Contact us for enterprise pricing →
            </a>
          </div>
        </div>

        {/* Guarantee Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
            <Shield className="w-6 h-6 text-green-400" />
            <span className="text-white font-medium">30-Day Money-Back Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
}