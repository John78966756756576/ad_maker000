import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'backdrop-blur-md bg-white/80 shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#FF6B47] rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-[#2D3436]">AdMagic</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Features</a>
            <a href="#how-it-works" className="text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">How It Works</a>
            <a href="#pricing" className="text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Pricing</a>
            <a href="#testimonials" className="text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Reviews</a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Sign In</button>
            <button className="bg-[#FF6B47] text-white px-6 py-2 rounded-lg hover:bg-[#E55A42] transition-all duration-200 hover:scale-105 font-medium">
              Start Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#DDE4E8] shadow-lg">
            <div className="px-5 py-4 space-y-4">
              <a href="#features" className="block text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Features</a>
              <a href="#how-it-works" className="block text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">How It Works</a>
              <a href="#pricing" className="block text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Pricing</a>
              <a href="#testimonials" className="block text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Reviews</a>
              <hr className="border-[#DDE4E8]" />
              <button className="block w-full text-left text-[#2D3436] hover:text-[#FF6B47] transition-colors duration-200">Sign In</button>
              <button className="w-full bg-[#FF6B47] text-white py-2 rounded-lg hover:bg-[#E55A42] transition-colors duration-200 font-medium">
                Start Free
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;