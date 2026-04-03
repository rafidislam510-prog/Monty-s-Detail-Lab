import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Mail, Clock, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'About', path: '/about' },
  ];

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#FAFAFA]">
      {/* Header - Glassmorphism */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500',
          isScrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md py-4 shadow-lg border-b border-white/10' 
            : (isHome ? 'bg-transparent py-6' : 'bg-[#0A0A0A] py-6')
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center group z-50">
              <img 
                src="https://i.imgur.com/O568XJu.png" 
                alt="Monty's Detail Lab Logo" 
                className="h-12 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      'relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full',
                      isActive 
                        ? 'text-white bg-white/10' 
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pl-4">
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#0E5296] hover:bg-[#0c4682] transition-all duration-300 ease-in-out rounded-full overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span className="relative z-10 flex items-center">
                    Book Now
                  </span>
                </Link>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className={cn(
                "md:hidden p-2 z-50 rounded-full transition-colors",
                isMobileMenuOpen ? "text-gray-900 hover:bg-gray-100" : "text-white hover:bg-white/10"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'text-3xl font-bold py-4 border-b border-gray-100 transition-colors',
                    location.pathname === link.path ? 'text-[#0E5296]' : 'text-gray-900'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="text-3xl font-bold py-4 border-b border-gray-100 text-gray-900 flex items-center justify-between group"
              >
                Contact
                <ArrowRight className="w-8 h-8 text-[#0E5296] transform group-hover:translate-x-2 transition-transform" />
              </Link>
              
              <div className="pt-12 flex flex-col space-y-6">
                <a href="tel:4237740722" className="flex items-center text-lg font-medium text-gray-600">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mr-4">
                    <Phone className="w-5 h-5 text-[#0E5296]" />
                  </div>
                  (423) 774-0722
                </a>
                <a href="mailto:montysdetaillab@gmail.com" className="flex items-center text-lg font-medium text-gray-600">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mr-4">
                    <Mail className="w-5 h-5 text-[#0E5296]" />
                  </div>
                  Email Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer - Architectural & Clean */}
      <footer className="bg-[#0A0A0A] text-white pt-24 pb-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Link to="/" className="block mb-6">
                <img 
                  src="https://i.imgur.com/O568XJu.png" 
                  alt="Monty's Detail Lab Logo" 
                  className="h-16 md:h-20 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <p className="text-gray-400 mb-8 text-lg leading-relaxed max-w-sm">
                High-quality mobile auto detailing with a focus on precision, protection, and convenience.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center text-white font-semibold hover:text-[#0E5296] transition-colors"
              >
                Book an Appointment 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 lg:col-start-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Navigation</h3>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-300 hover:text-white transition-colors font-medium">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Contact</h3>
              <ul className="space-y-4">
                <li>
                  <a href="tel:4237740722" className="text-gray-300 hover:text-white transition-colors font-medium text-lg">
                    (423) 774-0722
                  </a>
                </li>
                <li>
                  <a href="mailto:montysdetaillab@gmail.com" className="text-gray-300 hover:text-white transition-colors font-medium">
                    montysdetaillab@gmail.com
                  </a>
                </li>
                <li className="text-gray-400 pt-2">
                  Murfreesboro, TN<br />& Surrounding Areas
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Hours</h3>
              <ul className="space-y-4">
                <li className="flex flex-col">
                  <span className="text-white font-medium mb-1">Monday – Friday</span>
                  <span className="text-gray-400">1:00 PM – 6:00 PM</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-white font-medium mb-1">Saturday – Sunday</span>
                  <span className="text-gray-400">9:00 AM – 6:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Monty's Detail Lab. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-6">
              <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
