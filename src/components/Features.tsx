import React from 'react';
import { Brain, Layout, Palette, Cloud, Zap, Settings, Download, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Generation',
      description: 'Advanced AI creates professional ads from simple text descriptions. No design skills needed.',
      color: '#FF6B47',
      bgColor: 'bg-[#FF6B47]/10',
    },
    {
      icon: Layout,
      title: 'Multiple Formats',
      description: 'Generate ads for social media, web banners, print materials, and more with perfect sizing.',
      color: '#A8C09A',
      bgColor: 'bg-[#A8C09A]/10',
    },
    {
      icon: Palette,
      title: 'Brand Consistency',
      description: 'Maintain your brand colors, fonts, and style across all generated advertisements.',
      color: '#9B59B6',
      bgColor: 'bg-[#9B59B6]/10',
    },
    {
      icon: Cloud,
      title: 'Export Anywhere',
      description: 'Download in high resolution or share directly to your favorite platforms and tools.',
      color: '#FFD93D',
      bgColor: 'bg-[#FFD93D]/10',
    },
  ];

  const additionalFeatures = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Generate professional ads in under 30 seconds',
    },
    {
      icon: Settings,
      title: 'Easy Customization',
      description: 'Fine-tune every element to match your vision',
    },
    {
      icon: Download,
      title: 'HD Downloads',
      description: 'Export in multiple formats and resolutions',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share and collaborate with your team members',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#FF6B47]/10 px-4 py-2 rounded-full">
            <Zap className="w-4 h-4 text-[#FF6B47]" />
            <span className="text-sm text-[#FF6B47] font-medium">Features</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2D3436]">
            Everything you need to create{' '}
            <span className="text-[#FF6B47]">amazing ads</span>
          </h2>
          
          <p className="text-lg text-[#2D3436]/70 max-w-2xl mx-auto leading-relaxed">
            Our AI-powered platform gives you all the tools and features needed to create professional advertisements that convert.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white p-8 rounded-2xl border border-[#DDE4E8] hover:border-[#FF6B47]/20 hover:shadow-xl hover:shadow-[#FF6B47]/5 transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
              </div>
              
              <h3 className="text-xl font-semibold text-[#2D3436] mb-3 group-hover:text-[#FF6B47] transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-[#2D3436]/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-[#F8F6F3] rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-semibold text-[#2D3436] mb-4">
              Plus so much more
            </h3>
            <p className="text-[#2D3436]/70 max-w-xl mx-auto">
              Discover additional powerful features that make AdMagic the complete solution for your advertising needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="text-center space-y-4 group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto shadow-sm group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-[#FF6B47]" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#2D3436]">{feature.title}</h4>
                  <p className="text-sm text-[#2D3436]/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;