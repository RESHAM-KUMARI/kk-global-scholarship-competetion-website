import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Sparkles } from "lucide-react";

interface FooterLink {
  name: string;
  href: string;
}

export default function Footer() {
  const quickLinks: FooterLink[] = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Scholarships", href: "/scholarships" },
    
    
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-400" />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                KK Padho India
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students through free education and exclusive scholarships.
            </p>
            <div className="pt-2">
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Contact Info
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-emerald-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3 group">
                <div className="bg-white/10 p-1.5 rounded-lg group-hover:bg-blue-500/20 transition-all duration-200">
                  <Phone className="h-4 w-4 text-blue-400 group-hover:text-blue-300" />
                </div>
                <span className="text-sm group-hover:text-blue-300 transition-colors">+91 9123744290</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-white/10 p-1.5 rounded-lg group-hover:bg-emerald-500/20 transition-all duration-200">
                  <Mail className="h-4 w-4 text-emerald-400 group-hover:text-emerald-300" />
                </div>
                <span className="text-sm break-all group-hover:text-emerald-300 transition-colors">padoindia873@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="bg-white/10 p-1.5 rounded-lg group-hover:bg-purple-500/20 transition-all duration-200 mt-0.5">
                  <MapPin className="h-4 w-4 text-purple-400 group-hover:text-purple-300" />
                </div>
                <span className="text-sm group-hover:text-purple-300 transition-colors">Kolkata, West Bengal, India, 700125</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white relative inline-block">
              Follow Us
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-pink-500 rounded-full"></span>
            </h4>
            <div className="flex flex-wrap gap-3">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2.5 rounded-full hover:bg-[#1877F2] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2.5 rounded-full hover:bg-[#1DA1F2] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2.5 rounded-full hover:bg-[#E4405F] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2.5 rounded-full hover:bg-[#0A66C2] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-2.5 rounded-full hover:bg-[#FF0000] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
              </a>
            </div>
            <p className="text-xs text-gray-500 mt-4 flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Follow us on social media
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-10 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 KK Padho India. All rights reserved. | v2.0.0
          </p>
        </div>
      </div>
    </footer>
  );
}