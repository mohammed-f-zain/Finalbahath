import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Heart
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <Search className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
                <User className="h-3 w-3 sm:h-4 sm:w-4 text-blue-400 absolute -top-1 -right-1" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold text-blue-400">BAHATH</span>
                <span className="text-xl sm:text-2xl font-bold text-blue-300 ml-1">JOBZ</span>
              </div>
            </Link>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm sm:text-base">
              Connecting talented professionals with their dream careers and helping companies 
              find the perfect candidates.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link to="/jobs" className="text-gray-300 hover:text-white transition-colors">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-white transition-colors">
                  Career Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>                
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Signup / Login</h3>
            <ul className="space-y-2 text-sm sm:text-base">
               <li>
                <Link to="/auth/register" className="text-gray-300 hover:text-white transition-colors">
                 Signup
                </Link>
              </li>
              <li>
                <Link to="/auth/login" className="text-gray-300 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:Inquiries@bahathjobz.com" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base break-all">
                  Inquiries@bahathjobz.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              <span className="text-gray-600">•</span>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              <span className="text-gray-600">•</span>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm text-center">
              © 2025 BAHATH JOBZ. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}