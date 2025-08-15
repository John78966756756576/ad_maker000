import React from 'react';
import { MessageSquare, Sparkles, Download, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      icon: MessageSquare,
      title: 'Describe Your Vision',
      description: 'Tell us what kind of ad you want to create. Be as detailed or as simple as you like.',
      details: 'Just type "Create a summer sale ad for my clothing store with bright colors" and we\'ll handle the rest.',
      color: '#FF6B47',
      image: '💭',
    },
    {
      step: 2,
      icon: Sparkles,
      title: 'AI Creates Options',
      description: 'Our advanced AI generates multiple professional ad variations based on your description.',
      details: 'Get 3-5 different design options in seconds, each optimized for your specific needs.',
      color: '#A8C09A',
      image: '✨',
    },
    {
      step: 3,
      icon: Download,
      title: 'Customize & Export',
      description: 'Make final tweaks to your favorite design and download in any format you need.',
      details: 'Export as PNG, JPG, PDF, or share directly to social media platforms.',
      color: '#9B59B6',
      image: '🎨',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#F8F6F3]">
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#A8C09A]/10 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-[#A8C09A]" />
            <span className="text-sm text-[#A8C09A] font-medium">How It Works</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2D3436]">
            Create ads in{' '}
            <span className="text-[#A8C09A]">3 simple steps</span>
          </h2>
          
          <p className="text-lg text-[#2D3436]/70 max-w-2xl mx-auto leading-relaxed">
            From idea to professional advertisement in minutes. Our streamlined process makes it easy for anyone to create stunning ads.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${step.color}20` }}
                    >
                      <step.icon className="w-8 h-8" style={{ color: step.color }} />
                    </div>
                    <div className="flex items-center space-x-3">
                      <span 
                        className="text-sm font-bold px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: step.color }}
                      >
                        Step {step.step}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold text-[#2D3436]">
                      {step.title}
                    </h3>
                    
                    <p className="text-lg text-[#2D3436]/70 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <p className="text-[#2D3436]/60 italic bg-white/50 p-4 rounded-xl border-l-4" style={{ borderColor: step.color }}>
                      {step.details}
                    </p>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block">
                      <div className="flex items-center space-x-2 text-[#2D3436]/40 mt-8">
                        <span className="text-sm font-medium">Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Visual */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative">
                    <div 
                      className="bg-white rounded-3xl p-8 shadow-2xl border-4 hover:scale-105 transition-transform duration-300"
                      style={{ borderColor: `${step.color}20` }}
                    >
                      {/* Mock interface for each step */}
                      {step.step === 1 && (
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 mb-6">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: step.color }} />
                            <span className="text-sm text-[#2D3436]/60">Describe Your Ad</span>
                          </div>
                          <div className="bg-[#F1F2F6] rounded-xl p-4 space-y-2">
                            <div className="text-xs text-[#2D3436]/40 uppercase tracking-wide">Your Prompt</div>
                            <div className="text-[#2D3436]">Create a summer sale ad for my clothing store with bright colors and a 30% off message</div>
                          </div>
                          <div className="text-6xl text-center">{step.image}</div>
                        </div>
                      )}
                      
                      {step.step === 2 && (
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 mb-6">
                            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: step.color }} />
                            <span className="text-sm text-[#2D3436]/60">AI Generating...</span>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-gradient-to-br from-[#FF6B47] to-[#E55A42] rounded-lg p-3 text-white text-xs">
                              <div className="mb-2 font-semibold">Option 1</div>
                              <div>Summer Sale!</div>
                            </div>
                            <div className="bg-gradient-to-br from-[#A8C09A] to-[#8FA787] rounded-lg p-3 text-white text-xs">
                              <div className="mb-2 font-semibold">Option 2</div>
                              <div>30% Off Everything!</div>
                            </div>
                            <div className="bg-gradient-to-br from-[#9B59B6] to-[#8E44AD] rounded-lg p-3 text-white text-xs">
                              <div className="mb-2 font-semibold">Option 3</div>
                              <div>Limited Time Offer</div>
                            </div>
                            <div className="bg-gradient-to-br from-[#FFD93D] to-[#F39C12] rounded-lg p-3 text-[#2D3436] text-xs">
                              <div className="mb-2 font-semibold">Option 4</div>
                              <div>Shop Now & Save!</div>
                            </div>
                          </div>
                          <div className="text-4xl text-center">{step.image}</div>
                        </div>
                      )}
                      
                      {step.step === 3 && (
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 mb-6">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: step.color }} />
                            <span className="text-sm text-[#2D3436]/60">Ready to Export</span>
                          </div>
                          <div className="bg-gradient-to-br from-[#FF6B47] to-[#E55A42] rounded-xl p-6 text-white">
                            <div className="text-lg font-bold mb-2">SUMMER SALE</div>
                            <div className="text-sm mb-3">30% OFF EVERYTHING</div>
                            <div className="bg-white/20 px-3 py-1 rounded text-xs w-fit">Shop Now</div>
                          </div>
                          <div className="flex space-x-2 text-xs">
                            <button className="bg-[#2D3436] text-white px-3 py-1 rounded">PNG</button>
                            <button className="bg-[#2D3436] text-white px-3 py-1 rounded">JPG</button>
                            <button className="bg-[#2D3436] text-white px-3 py-1 rounded">PDF</button>
                          </div>
                          <div className="text-4xl text-center">{step.image}</div>
                        </div>
                      )}
                    </div>
                    
                    {/* Decorative elements */}
                    <div 
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full opacity-20 animate-pulse"
                      style={{ backgroundColor: step.color }}
                    />
                    <div 
                      className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full opacity-30 animate-pulse"
                      style={{ backgroundColor: step.color, animationDelay: '1s' }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Mobile Next Step Indicator */}
              {index < steps.length - 1 && (
                <div className="lg:hidden flex justify-center mt-12">
                  <div className="flex flex-col items-center space-y-2">
                    <ArrowRight className="w-6 h-6 text-[#2D3436]/40 rotate-90" />
                    <span className="text-sm text-[#2D3436]/40">Next Step</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="bg-[#FF6B47] text-white px-8 py-4 rounded-xl hover:bg-[#E55A42] transition-all duration-200 hover:scale-105 font-semibold text-lg shadow-lg shadow-[#FF6B47]/25">
            Try It Now - It's Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;