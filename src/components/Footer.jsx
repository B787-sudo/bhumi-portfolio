import { Github, Linkedin, Mail, Twitter, Instagram, ChevronRight, Layout, Code2, Rocket } from 'lucide-react';
import { Link } from 'react-scroll';

const socialLinks = [
  { icon: Github, href: "https://github.com/B787-sudo", color: "hover:text-slate-200" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/bhumi-musale-a569612b5", color: "hover:text-blue-400" },
  { icon: Twitter, href: "#", color: "hover:text-indigo-400" },
  { icon: Instagram, href: "#", color: "hover:text-rose-400" },
];

const navLinks = [
  { name: 'Home', target: 'home' },
  { name: 'About', target: 'about' },
  { name: 'Skills', target: 'skills' },
  { name: 'Projects', target: 'projects' },
  { name: 'Experience', target: 'experience' },
  { name: 'Contact', target: 'contact' },
];

const services = [
  { icon: Layout, name: "Web Design" },
  { icon: Code2, name: "Full Stack Dev" },
  { icon: Rocket, name: "AI/ML Solutions" },
];

const Footer = () => {
  return (
    <footer className="bg-[#030014] border-t border-white/5 py-20 relative overflow-hidden">
       <div className="absolute -top-24 -left-20 w-80 h-80 bg-indigo-600/5 blur-[100px] rounded-full"></div>
       <div className="absolute -bottom-24 -right-20 w-80 h-80 bg-purple-600/5 blur-[100px] rounded-full"></div>

       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          
          <div className="col-span-1 md:col-span-1 space-y-6">
             <Link to="home" smooth={true} className="text-2xl font-black cursor-pointer group flex items-center gap-3 italic">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center group-hover:rotate-12 transition-transform shadow-xl shadow-indigo-500/20">
                   <span className="text-white">B</span>
                </div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-slate-400 tracking-tighter">
                   MUSALE
                </span>
             </Link>
             <p className="text-slate-400 font-medium leading-relaxed max-w-[200px]">
                Building next-generation digital experiences with a focus on AI and beautiful design.
             </p>
          </div>

          <div className="space-y-6">
             <h4 className="text-sm font-black uppercase tracking-widest text-white italic">Quick Links</h4>
             <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.target}>
                    <Link 
                      to={link.target} 
                      smooth={true} 
                      className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer text-sm font-bold flex items-center gap-2 group italic"
                    >
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-all opacity-0 group-hover:opacity-100" />
                      {link.name}
                    </Link>
                  </li>
                ))}
             </ul>
          </div>

          <div className="space-y-6">
             <h4 className="text-sm font-black uppercase tracking-widest text-white italic">Specializations</h4>
             <ul className="space-y-3">
                {services.map((service, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-400 text-sm font-bold italic">
                    <div className="p-2 rounded-lg bg-white/5 text-indigo-400">
                       <service.icon size={14} />
                    </div>
                    {service.name}
                  </li>
                ))}
             </ul>
          </div>

          <div className="space-y-8">
             <h4 className="text-sm font-black uppercase tracking-widest text-white italic">Stay Connected</h4>
             <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    className={`p-3 rounded-xl glass-card border-white/10 text-slate-400 transition-all hover:-translate-y-2 hover:border-indigo-500/30 ${social.color}`}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
             </div>
             <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 italic">
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Status</p>
                <p className="text-xs font-bold text-white flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                   Available for Projects
                </p>
             </div>
          </div>

       </div>

       <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">
             © {new Date().getFullYear()} Bhumi Musale. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase font-black tracking-widest text-slate-500">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
       </div>
    </footer>
  );
};

export default Footer;
