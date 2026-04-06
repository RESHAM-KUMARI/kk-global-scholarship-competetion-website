"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Home, Info, Calendar, FileText, Users, Settings, Phone, LogIn } from "lucide-react";

interface NavLink {
  name: string;
  href: string;
  icon: any;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Body scroll lock when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks: NavLink[] = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about", icon: Info },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "Get Exam", href: "/get-exam", icon: FileText },
    { name: "Committee Members", href: "/committee-members", icon: Users },
    { name: "Services", href: "/services", icon: Settings },
    { name: "Contact", href: "/contact", icon: Phone },
    { name: "Login", href: "/login", icon: LogIn },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center group flex-shrink-0">
            <div className="w-40 h-14 relative">
              <img
                src="/images/logo.png"
                alt="KK Padho India Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = "https://via.placeholder.com/160x56?text=KK+Padho+India";
                }}
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 inline-flex items-center gap-2"
              >
                <link.icon className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 focus:outline-none transition-all duration-200 z-50"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          <div className="flex-1 px-4 py-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-4 px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 border border-transparent hover:border-blue-100"
                onClick={() => setIsOpen(false)}
              >
                <link.icon className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
                {link.name}
              </Link>
            ))}
          </div>
          
          {/* Mobile Footer */}
          <div className="p-4 border-t border-gray-100">
            <p className="text-xs text-center text-gray-400">
              © 2024 KK Padho India
            </p>
          </div>
        </div>
      </div>

      {/* Overlay Background */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          style={{ top: '64px' }}
          onClick={() => setIsOpen(false)}
        />
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
}