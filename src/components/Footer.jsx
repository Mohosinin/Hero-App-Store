import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.png" alt="AppStore Logo" className="h-8 w-8" />
              <span className="text-lg font-bold">AppStore</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Your trusted source for productive applications. Build better, work smarter.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="/apps" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  All Apps
                </a>
              </li>
              <li>
                <a href="/installation" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  My Installation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors text-sm">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 text-violet-400" />
                <span className="text-slate-400 text-sm">123 Tech Street, Silicon Valley, CA 94000</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-violet-400" />
                <span className="text-slate-400 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-violet-400" />
                <span className="text-slate-400 text-sm">support@appstore.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-400 text-sm">
            &copy; 2025 AppStore. All rights reserved. Built with passion for productivity.
          </p>
        </div>
      </div>
    </footer>
  );
}
