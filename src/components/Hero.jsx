import { motion } from 'framer-motion';
import { Download, ChevronRight, Github, Linkedin, Mail, User, Code2 } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import profileImg from '../assets/bhumi-photo.png';

const Hero = () => {
  return (
    <SectionWrapper id="home" className="pt-40 md:pt-48 pb-20 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between text-left gap-12 relative">
        
        {/* Glowing Orbs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
        <div className="absolute top-40 -right-20 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>

        <div className="flex-1 space-y-8 z-10 relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-5 py-2 rounded-full text-indigo-400 font-semibold bg-indigo-500/10 border border-indigo-500/20 text-sm md:text-base tracking-wide uppercase inline-block mb-6">
              Welcome to my portfolio
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
              Hi, I'm <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500">
                Bhumi Musale
              </span>
            </h1>
            <h2 className="text-2xl md:text-4xl text-slate-300 font-bold mt-4 tracking-tight">
              Full Stack Developer | <span className="text-indigo-400">AI Enthusiast</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed font-medium"
          >
            I'm an Information Technology student specializing in building 
            <span className="text-white"> scalable applications</span> and 
            <span className="text-white"> AI-powered solutions</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap gap-5 pt-4"
          >
            <button className="btn-primary flex items-center gap-2 group shadow-indigo-500/10">
              View Projects 
              <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="btn-outline flex items-center gap-2 group hover:border-white/40 transition-colors">
              Download Resume
              <Download className="group-hover:-translate-y-1 transition-transform" size={20} />
            </button>
          </motion.div>

          <motion.div 
            className="flex items-center gap-6 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {[
              { Icon: Github, href: "https://github.com/B787-sudo" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/bhumi-musale-a569612b5" },
              { Icon: Mail, href: "mailto:bhumi.musale@example.com" }
            ].map(({ Icon, href }, i) => (
              <a 
                key={i} 
                href={href} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors p-3 rounded-xl glass-card hover:bg-white/10"
              >
                <Icon size={24} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile Image Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 max-w-md w-full relative group z-10"
        >
          <div className="relative aspect-square rounded-3xl overflow-hidden glass-card border-none shadow-2xl overflow-visible">
            {/* Inner background glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            {/* Visual representation of an avatar */}
            <div className="w-full h-full bg-[#0d0a1f] flex flex-col items-center justify-center relative overflow-hidden rounded-3xl border border-white/10 group-hover:border-white/20 transition-all duration-300 transform group-hover:-translate-y-2">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-[60px]"></div>
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-[60px]"></div>
               
               {/* Animated tech icons floating around (optional, but premium) */}
               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                 className="w-48 h-48 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center p-1 shadow-2xl shadow-indigo-500/20"
               >
                 <div className="w-full h-full rounded-full bg-[#030014] flex items-center justify-center overflow-hidden border border-white/5 relative group/img shadow-2xl">
                   {/* Bhumi's Photo */}
                   <img 
                      src={profileImg} 
                      alt="Bhumi Musale" 
                      className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700" 
                   />
                   {/* Lens Flare effect on hover */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity"></div>
                 </div>
               </motion.div>
               
               <div className="mt-8 text-center px-4">
                  <div className="h-2 w-24 bg-indigo-500/40 rounded-full mx-auto mb-2"></div>
                  <div className="h-2 w-16 bg-white/10 rounded-full mx-auto"></div>
               </div>
            </div>
            
            {/* Floating Info Cards */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 glass-card p-4 px-6 border-white/20 shadow-2xl hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-sm font-semibold text-white">Open to Work</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -left-12 bottom-1/4 glass-card p-4 px-6 border-white/20 shadow-2xl hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                  <Code2 size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Experience</p>
                  <p className="text-sm font-bold text-white">Full Stack Dev</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Hero;
