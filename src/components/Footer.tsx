import React from 'react';
import { Zap, Twitter, Facebook, Instagram, Linkedin as LinkedIn, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2D3436] text-white">
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#FF6B47] rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-semibold">AdMagic</span>
            </div>
            
            <p className="text-white/70 leading-relaxed">
              Create stunning AI-powered advertisements in seconds. Transform your marketing with the future of ad creation.
            </p>
            
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF6B47] transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF6B47] transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF6B47] transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF6B47] transition-colors duration-200">
                <LinkedIn className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Product</h3>
            <ul className="space-y-3">
              <li><a href="#features" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Features</a></li>
              <li><a href="#pricing" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Templates</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">API</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Integrations</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Tutorials</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Community</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">Case Studies</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#FF6B47] flex-shrink-0" />
                <a href="mailto:hello@admagic.com" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">
                  hello@admagic.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#FF6B47] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-white/70 hover:text-[#FF6B47] transition-colors duration-200">
                  +1 (234) 567-8900
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#FF6B47] flex-shrink-0 mt-0.5" />
                <span className="text-white/70">
                  123 Innovation Street<br />
                  San Francisco, CA 94105
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/60 text-sm">
              © {currentYear} AdMagic. All rights reserved.
            </div>
            
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-[#FF6B47] transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-[#FF6B47] transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-[#FF6B47] transition-colors duration-200">Cookie Policy</a>
              <a href="#" className="text-white/60 hover:text-[#FF6B47] transition-colors duration-200">GDPR</a>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="border-t border-white/5 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-sm text-white/50">
            <div className="flex items-center space-x-4">
              <span>Made with ❤️ for creators worldwide</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#00B894] rounded-full animate-pulse" />
                <span>All systems operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;