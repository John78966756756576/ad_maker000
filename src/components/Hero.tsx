import React from 'react';
import { ArrowRight, Play, Sparkles, Palette, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#F8F6F3] via-[#F8F6F3] to-[#DDE4E8] overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-12 h-12 bg-[#FFD93D] rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
      <div className="absolute top-40 right-20 w-8 h-8 bg-[#A8C09A] rounded-full opacity-30 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }} />
      <div className="absolute bottom-40 left-20 w-6 h-6 bg-[#9B59B6] rounded-full opacity-25 animate-bounce" style={{ animationDelay: '2s', animationDuration: '5s' }} />
      
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12 py-20">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-[#DDE4E8]">
              <Sparkles className="w-4 h-4 text-[#FF6B47]" />
              <span className="text-sm text-[#2D3436] font-medium">Join 10,000+ creators</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#2D3436] leading-tight">
                Create Stunning Ads with{' '}
                <span className="text-[#FF6B47] relative">
                  AI Magic
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#FF6B47]/20 rounded-full" />
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-[#2D3436]/70 leading-relaxed max-w-2xl">
                Transform your ideas into professional advertisements in seconds. No design skills required – just describe your vision and watch AI bring it to life.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-[#FF6B47] text-white px-8 py-4 rounded-xl hover:bg-[#E55A42] transition-all duration-200 hover:scale-105 font-semibold text-lg flex items-center justify-center space-x-2 shadow-lg shadow-[#FF6B47]/25">
                <span>Start Creating Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button className="group bg-white text-[#2D3436] px-8 py-4 rounded-xl border-2 border-[#FF6B47] hover:bg-[#FF6B47] hover:text-white transition-all duration-200 font-semibold text-lg flex items-center justify-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#2D3436]">10,000+</div>
                <div className="text-sm text-[#2D3436]/60">Ads Created</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#2D3436]">5 Min</div>
                <div className="text-sm text-[#2D3436]/60">Average Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#2D3436]">95%</div>
                <div className="text-sm text-[#2D3436]/60">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Illustration */}
          <div className="lg:col-span-2 relative">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main illustration container */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-[#FF6B47]/10 transform rotate-3 hover:rotate-1 transition-transform duration-500">
                <div className="space-y-6">
                  {/* Mock ad preview */}
                  <div className="bg-gradient-to-br from-[#FF6B47] to-[#E55A42] rounded-2xl p-6 text-white">
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Zap className="w-4 h-4" />
                      </div>
                      <span className="font-semibold">AI Generated</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Summer Sale</h3>
                    <p className="text-white/90 text-sm mb-4">Get 50% off all products this weekend only!</p>
                    <button className="bg-white text-[#FF6B47] px-4 py-2 rounded-lg text-sm font-semibold">
                      Shop Now
                    </button>
                  </div>
                  
                  {/* Generation process indicators */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-[#00B894] rounded-full animate-pulse" />
                      <span className="text-sm text-[#2D3436]">Analyzing your prompt...</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-[#00B894] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                      <span className="text-sm text-[#2D3436]">Generating design...</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-[#A8C09A] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                      <span className="text-sm text-[#2D3436]">Optimizing layout...</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements around illustration */}
              <div className="absolute -top-4 -right-4 bg-[#A8C09A] p-3 rounded-2xl shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                <Palette className="w-6 h-6 text-white" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-[#9B59B6] p-3 rounded-2xl shadow-lg animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;