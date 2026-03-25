import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, User, Code2, Briefcase, FileText, Mail, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', target: 'home', icon: Home },
  { name: 'About', target: 'about', icon: User },
  { name: 'Skills', target: 'skills', icon: Code2 },
  { name: 'Projects', target: 'projects', icon: Briefcase },
  { name: 'Experience', target: 'experience', icon: FileText },
  { name: 'Contact', target: 'contact', icon: Mail },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
      scrolled ? 'bg-[#030014]/80 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link 
          to="home" 
          smooth={true} 
          className="text-xl font-bold cursor-pointer group flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center group-hover:rotate-12 transition-transform">
            <span className="text-white">B</span>
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Musale
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.target}
              to={link.target}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="text-indigo-400 font-semibold"
              className="text-slate-300 hover:text-white transition-colors cursor-pointer text-sm font-medium relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          <Link to="contact" smooth={true} offset={-80}>
            <button className="btn-primary text-sm px-5 py-2">
              Hire Me
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center text-slate-300">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#030014]/95 backdrop-blur-3xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.target}
                    to={link.target}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-4 text-slate-300 hover:text-white text-lg py-2 border-b border-white/5"
                  >
                    <Icon size={20} className="text-indigo-400" />
                    {link.name}
                  </Link>
                );
              })}
              <button className="btn-primary mt-4 w-full">
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
