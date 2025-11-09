'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    title: 'CEO',
    company: 'TechVision Inc',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'Working with this team transformed our business operations. Their strategic insights and professional approach delivered results beyond our expectations. Revenue increased by 45% in just six months.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    title: 'Founder',
    company: 'GrowthLabs',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'The level of expertise and dedication is unmatched. They took time to understand our unique challenges and crafted solutions that perfectly fit our needs. Absolutely phenomenal service.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    title: 'Director of Operations',
    company: 'Innovate Solutions',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'Professional, responsive, and results-driven. Their team became an extension of ours, providing invaluable guidance every step of the way. We couldn\'t have achieved our goals without them.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    title: 'Managing Partner',
    company: 'Summit Ventures',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'Exceptional quality and attention to detail. They delivered comprehensive solutions that addressed both immediate needs and long-term growth. A true partner in our success.',
    rating: 5,
  },
  {
    name: 'Jennifer Lee',
    title: 'VP of Strategy',
    company: 'Nexus Group',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    quote: 'Their strategic planning services were game-changing for our organization. Clear communication, expert guidance, and measurable results. Highly recommend to any business looking to scale.',
    rating: 5,
  },
  {
    name: 'Robert Martinez',
    title: 'Chief Innovation Officer',
    company: 'FutureWorks',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    quote: 'Outstanding professionalism and expertise. They helped us navigate complex challenges with innovative solutions. The ROI has been remarkable, and our team is more efficient than ever.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerView = 3;
  const maxIndex = Math.max(0, testimonials.length - testimonialsPerView);

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Client Success Stories</span>
          <h2 className="font-serif text-5xl lg:text-6xl font-bold text-slate-900 mt-4 mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            Don't just take our word for it. Here's what our clients have to say about their experience working with us.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110 border border-slate-200"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-6 h-6 text-slate-700" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110 border border-slate-200"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-6 h-6 text-slate-700" />
          </button>

          {/* Testimonials Carousel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / testimonialsPerView)}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4"
                >
                  <div className="bg-slate-50 rounded-2xl p-8 h-full flex flex-col shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                    {/* Quote Icon */}
                    <div className="mb-6">
                      <Quote className="w-10 h-10 text-blue-600 opacity-50" />
                    </div>

                    {/* Rating */}
                    <div className="flex space-x-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-slate-700 leading-relaxed mb-8 flex-grow italic">
                      "{testimonial.quote}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center space-x-4 pt-6 border-t border-slate-200">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-100"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{testimonial.name}</div>
                        <div className="text-sm text-slate-600">
                          {testimonial.title}, {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-12">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentIndex === index
                    ? 'bg-blue-600 w-8'
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to testimonial set ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mt-20 pt-20 border-t border-slate-200">
          {[
            { number: '500+', label: 'Happy Clients' },
            { number: '98%', label: 'Satisfaction Rate' },
            { number: '15+', label: 'Years Experience' },
            { number: '50+', label: 'Industry Awards' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-blue-900 mb-2">{stat.number}</div>
              <div className="text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}