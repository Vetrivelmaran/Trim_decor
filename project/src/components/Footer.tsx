import React from 'react';
import { Sparkles, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">
                <span className="bg-gradient-to-r from-[#fde500] to-[#bf5700] bg-clip-text text-transparent">Trim</span>
                <span className="text-[#ff00c5]"> Decoration</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Creating magical experiences through stunning event decorations. Transform your special moments with our creative expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Wedding Decorations</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Birthday Parties</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Corporate Events</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Anniversary Celebrations</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Baby Showers</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Photo Backdrops</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-purple-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-purple-400 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-purple-400 transition-colors">Gallery</a></li>
              <li><a href="#about" className="hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div>
                <div className="font-medium text-white">Phone</div>
                <div>+1 (555) 123-4567</div>
              </div>
              <div>
                <div className="font-medium text-white">Email</div>
                <div>hello@trimdecoration.com</div>
              </div>
              <div>
                <div className="font-medium text-white">Address</div>
                <div>123 Event Street<br />City, State 12345</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Trim Decoration. All rights reserved. Made with ❤️ for creating magical moments.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;