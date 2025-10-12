import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="border-t-4 relative overflow-hidden" style={{ 
      background: 'linear-gradient(135deg, #ea9caf 0%, #f0b5c3 50%, #c2dc80 100%)',
      borderColor: '#c2dc80'
    }}>
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div 
              className="cursor-pointer group inline-block"
              onClick={() => navigate('/')}
            >
              <h3 className="text-4xl font-serif font-bold text-white mb-2 group-hover:scale-105 transition-transform">
                Allsaa
              </h3>
              <div className="h-1 w-20 bg-white rounded-full"></div>
            </div>
            <p className="text-white/95 text-base leading-relaxed font-medium">
              Crafting beautiful jewelry pieces that celebrate life's precious moments. 
              Quality, elegance, and style in every design.
            </p>
            <div className="flex space-x-3">
              <a 
                href="https://www.facebook.com/allsaa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-pink transition-all duration-300 hover:scale-110 shadow-lg"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/allsaa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-pink transition-all duration-300 hover:scale-110 shadow-lg"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.twitter.com/allsaa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-pink transition-all duration-300 hover:scale-110 shadow-lg"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-white text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => navigate('/')}
                  className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 text-left font-medium flex items-center"
                >
                  <span className="mr-2">→</span> Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate('/')}
                  className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 text-left font-medium flex items-center"
                >
                  <span className="mr-2">→</span> Products
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate('/custom-jewelry')}
                  className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 text-left font-medium flex items-center"
                >
                  <span className="mr-2">→</span> Custom Jewelry
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate('/contact')}
                  className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 text-left font-medium flex items-center"
                >
                  <span className="mr-2">→</span> Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold mb-6 text-white text-lg">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => navigate('/contact')}
                  className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 text-left font-medium flex items-center"
                >
                  <span className="mr-2">→</span> Contact Us
                </button>
              </li>
              <li>
                <a href="#" className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 font-medium flex items-center">
                  <span className="mr-2">→</span> Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 font-medium flex items-center">
                  <span className="mr-2">→</span> Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 font-medium flex items-center">
                  <span className="mr-2">→</span> Warranty
                </a>
              </li>
              <li>
                <a href="#" className="text-white/95 hover:text-white hover:translate-x-2 transition-all duration-300 font-medium flex items-center">
                  <span className="mr-2">→</span> FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-6 text-white text-lg">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-white/95 group hover:text-white transition-colors">
                <div className="mt-1 p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-all">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold text-sm mb-1">Phone</p>
                  <span className="font-medium">+91 98765 43210</span>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-white/95 group hover:text-white transition-colors">
                <div className="mt-1 p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-all">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold text-sm mb-1">Email</p>
                  <span className="font-medium">hello@allsaa.com</span>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-white/95 group hover:text-white transition-colors">
                <div className="mt-1 p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-all">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold text-sm mb-1">Location</p>
                  <span className="font-medium">Karol Bagh, New Delhi 110005</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-white/30 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-white font-semibold text-base">© 2024 Allsaa. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-white/90 hover:text-white transition-colors font-semibold hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors font-semibold hover:underline">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;