import React from 'react';
import { Check, Zap, Crown, Users } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: 0,
      period: 'forever',
      description: 'Perfect for trying out AdMagic',
      icon: Zap,
      color: '#A8C09A',
      bgColor: 'bg-[#A8C09A]/10',
      features: [
        '5 ads per month',
        'Basic AI generation',
        'Standard resolution exports',
        'Watermarked downloads',
        'Email support',
      ],
      limitations: [
        'Limited templates',
        'Basic customization',
      ],
      cta: 'Start Free',
      ctaStyle: 'bg-[#A8C09A] hover:bg-[#8FA787]',
      popular: false,
    },
    {
      name: 'Pro',
      price: 19,
      period: 'month',
      description: 'Everything you need to create amazing ads',
      icon: Crown,
      color: '#FF6B47',
      bgColor: 'bg-[#FF6B47]/10',
      features: [
        'Unlimited ads',
        'Advanced AI generation',
        'HD & 4K exports',
        'No watermarks',
        'All formats (PNG, JPG, PDF, SVG)',
        'Priority support',
        'Custom brand kit',
        'Advanced templates',
        'Batch processing',
      ],
      cta: 'Start Pro Trial',
      ctaStyle: 'bg-[#FF6B47] hover:bg-[#E55A42]',
      popular: true,
    },
    {
      name: 'Team',
      price: 49,
      period: 'month',
      description: 'For teams and agencies',
      icon: Users,
      color: '#9B59B6',
      bgColor: 'bg-[#9B59B6]/10',
      features: [
        'Everything in Pro',
        'Up to 10 team members',
        'Shared brand assets',
        'Collaboration tools',
        'Team analytics',
        'Custom integrations',
        'Dedicated account manager',
        'White-label options',
        'API access',
      ],
      cta: 'Contact Sales',
      ctaStyle: 'bg-[#9B59B6] hover:bg-[#8E44AD]',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#9B59B6]/10 px-4 py-2 rounded-full">
            <Crown className="w-4 h-4 text-[#9B59B6]" />
            <span className="text-sm text-[#9B59B6] font-medium">Pricing</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2D3436]">
            Choose your{' '}
            <span className="text-[#FF6B47]">perfect plan</span>
          </h2>
          
          <p className="text-lg text-[#2D3436]/70 max-w-2xl mx-auto leading-relaxed">
            Start free and upgrade as you grow. All plans include our core AI ad generation features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-3xl border-2 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                plan.popular 
                  ? 'border-[#FF6B47] shadow-xl shadow-[#FF6B47]/10 scale-105' 
                  : 'border-[#DDE4E8] hover:border-[#FF6B47]/30'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-[#FF6B47] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center space-y-4 mb-8">
                <div className={`w-16 h-16 ${plan.bgColor} rounded-2xl flex items-center justify-center mx-auto`}>
                  <plan.icon className="w-8 h-8" style={{ color: plan.color }} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-[#2D3436]">{plan.name}</h3>
                  <p className="text-[#2D3436]/60 text-sm">{plan.description}</p>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-[#2D3436]">${plan.price}</span>
                    <span className="text-[#2D3436]/60">/{plan.period}</span>
                  </div>
                  {plan.price > 0 && (
                    <p className="text-sm text-[#2D3436]/50">Billed monthly</p>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-[#00B894]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#00B894]" />
                    </div>
                    <span className="text-[#2D3436]/80 text-sm">{feature}</span>
                  </div>
                ))}
                
                {plan.limitations && plan.limitations.map((limitation, limitIndex) => (
                  <div key={limitIndex} className="flex items-center space-x-3 opacity-50">
                    <div className="w-5 h-5 bg-[#2D3436]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-0.5 bg-[#2D3436]/40 rounded" />
                    </div>
                    <span className="text-[#2D3436]/60 text-sm">{limitation}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className={`w-full text-white py-4 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-lg ${plan.ctaStyle}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center space-y-8">
          <div className="bg-[#F8F6F3] rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-[#2D3436] mb-4">
              All plans include:
            </h3>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-[#2D3436]/70">
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#00B894]" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#00B894]" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#00B894]" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#00B894]" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
          
          <p className="text-[#2D3436]/60 max-w-2xl mx-auto">
            Questions about pricing? <a href="#" className="text-[#FF6B47] hover:underline">Contact our team</a> for custom enterprise solutions and volume discounts.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;