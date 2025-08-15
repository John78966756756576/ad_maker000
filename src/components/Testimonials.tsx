import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Marketing Manager',
      company: 'TechStart Inc.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 5,
      text: 'AdMagic transformed our advertising workflow. What used to take our design team days now takes minutes. The AI generates exactly what we envision.',
      highlight: 'Saves us days of work',
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Small Business Owner',
      company: 'Local Coffee Co.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 5,
      text: 'As someone with zero design skills, AdMagic is a lifesaver. I can create professional ads for my coffee shop in minutes. My sales have increased 40%!',
      highlight: '40% increase in sales',
    },
    {
      id: 3,
      name: 'Emma Thompson',
      role: 'Creative Director',
      company: 'Bright Agency',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 5,
      text: 'The quality and variety of ads AdMagic generates is impressive. It\'s become an essential tool in our creative process and our clients love the results.',
      highlight: 'Essential creative tool',
    },
    {
      id: 4,
      name: 'James Wilson',
      role: 'E-commerce Manager',
      company: 'Fashion Forward',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 5,
      text: 'We run multiple campaigns across different platforms. AdMagic helps us maintain brand consistency while creating unique ads for each channel.',
      highlight: 'Perfect brand consistency',
    },
    {
      id: 5,
      name: 'Lisa Park',
      role: 'Freelance Designer',
      company: 'Independent',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 5,
      text: 'AdMagic doesn\'t replace creativity—it enhances it. I can explore more concepts faster and deliver better results to my clients.',
      highlight: 'Enhances creativity',
    },
    {
      id: 6,
      name: 'David Kumar',
      role: 'Startup Founder',
      company: 'GreenTech Solutions',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 5,
      text: 'With a limited budget, we couldn\'t afford a design agency. AdMagic gives us professional-quality ads at a fraction of the cost.',
      highlight: 'Fraction of the cost',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-[#F8F6F3] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#FFD93D]/10 px-4 py-2 rounded-full">
            <Star className="w-4 h-4 text-[#FFD93D]" />
            <span className="text-sm text-[#FFD93D] font-medium">Testimonials</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2D3436]">
            Loved by{' '}
            <span className="text-[#FF6B47]">10,000+ creators</span>
          </h2>
          
          <p className="text-lg text-[#2D3436]/70 max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it. See what our customers have to say about their experience with AdMagic.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-[#FF6B47]/5 border border-[#DDE4E8]/50">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Quote */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center space-x-2">
                  <Quote className="w-8 h-8 text-[#FF6B47]/20" />
                  <div className="flex space-x-1">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FFD93D] text-[#FFD93D]" />
                    ))}
                  </div>
                </div>
                
                <blockquote className="text-xl md:text-2xl text-[#2D3436] leading-relaxed font-medium">
                  "{testimonials[currentIndex].text}"
                </blockquote>
                
                <div className="flex items-center space-x-4">
                  <div className="inline-flex items-center space-x-2 bg-[#FF6B47]/10 px-4 py-2 rounded-full">
                    <div className="w-2 h-2 bg-[#FF6B47] rounded-full animate-pulse" />
                    <span className="text-sm text-[#FF6B47] font-medium">
                      {testimonials[currentIndex].highlight}
                    </span>
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className="flex lg:flex-col items-center lg:items-center space-x-4 lg:space-x-0 lg:space-y-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 lg:w-24 lg:h-24 rounded-full object-cover border-4 border-[#FF6B47]/20"
                />
                <div className="text-center lg:text-center">
                  <div className="font-semibold text-[#2D3436] text-lg">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-[#2D3436]/60 text-sm">
                    {testimonials[currentIndex].role}
                  </div>
                  <div className="text-[#FF6B47] text-sm font-medium">
                    {testimonials[currentIndex].company}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white border border-[#DDE4E8] rounded-full flex items-center justify-center hover:border-[#FF6B47] hover:text-[#FF6B47] transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex ? 'bg-[#FF6B47] w-8' : 'bg-[#DDE4E8] hover:bg-[#FF6B47]/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white border border-[#DDE4E8] rounded-full flex items-center justify-center hover:border-[#FF6B47] hover:text-[#FF6B47] transition-all duration-200 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#2D3436]">10,000+</div>
            <div className="text-[#2D3436]/60 text-sm">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#2D3436]">50,000+</div>
            <div className="text-[#2D3436]/60 text-sm">Ads Created</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#2D3436]">4.9/5</div>
            <div className="text-[#2D3436]/60 text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#2D3436]">99%</div>
            <div className="text-[#2D3436]/60 text-sm">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;