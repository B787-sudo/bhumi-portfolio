import { motion } from 'framer-motion';
import { Calendar, Award, Palette, Code, GraduationCap, Trophy } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const experienceData = [
  {
    company: "Student Council",
    role: "Head of Council – Creativity",
    period: "2023 - 2024",
    desc: "Leading high-impact creative initiatives for college events, managing a team of talented designers, and streamlining creative workflows for major campus festivities.",
    icon: Palette,
    color: "bg-purple-500"
  },
  {
    company: "Innovation Hub",
    role: "Hackathon Participant",
    period: "Ongoing",
    desc: "Actively participating in national-level hackathons, building rapid prototypes, and collaborating in intense environments to solve real-world problems through technology.",
    icon: Trophy,
    color: "bg-indigo-500"
  },
  {
    company: "Online Learning",
    role: "Data Science Specialization",
    period: "2023",
    desc: "Completed an intensive specialization in Data Science, focusing on data analysis, statistical modeling, and machine learning with Python and Pandas.",
    icon: GraduationCap,
    color: "bg-blue-500"
  }
];

const ExperienceItem = ({ role, company, period, desc, icon: Icon, color, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative pl-12 md:pl-0 mb-16 last:mb-0"
    >
      <div className="md:flex items-start gap-12 group">
        
        {/* Date Section - Desktop Only */}
        <div className="hidden md:flex flex-1 flex-col items-end pt-2">
           <div className="flex items-center gap-2 text-indigo-400 font-black text-sm uppercase tracking-widest mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
              <Calendar size={14} />
              {period}
           </div>
           <h4 className="text-xl font-black text-white text-right leading-tight max-w-[200px]">{company}</h4>
        </div>

        {/* Timeline Center Element */}
        <div className="absolute left-0 top-0 h-full w-0.5 md:left-1/2 md:-translate-x-1/2 md:hidden">
           <div className="h-full w-full bg-white/5"></div>
        </div>
        
        <div className="absolute left-[-2px] md:left-1/2 top-0 md:-translate-x-1/2 z-20">
           <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 ${color}`}>
              <Icon size={20} />
           </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 glass-card p-8 group-hover:border-white/10 transition-all border-none relative overflow-hidden">
           <div className="md:hidden flex items-center gap-2 text-indigo-400 font-black text-[10px] uppercase tracking-widest mb-2">
              <Calendar size={12} />
              {period}
           </div>
           <h3 className="text-2xl font-black text-white mb-1 tracking-tight group-hover:text-indigo-400 transition-colors uppercase italic">{role}</h3>
           <h4 className="md:hidden text-lg font-bold text-slate-300 mb-4">{company}</h4>
           <p className="text-slate-400 leading-relaxed font-medium mt-4">{desc}</p>
           
           <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <SectionWrapper id="experience" className="py-32">
       <div className="text-center mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 blur-[150px] -z-10 rounded-full"></div>
          <h2 className="section-heading mx-auto">Experience & Activities</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium">
             My journey through academia and technology, blending creativity with engineering.
          </p>
       </div>

       <div className="relative max-w-5xl mx-auto px-4">
          {/* Vertical line for desktop */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-white/5 to-transparent hidden md:block"></div>
          
          <div className="space-y-4">
             {experienceData.map((item, index) => (
                <ExperienceItem key={index} {...item} index={index} />
             ))}
          </div>
       </div>
    </SectionWrapper>
  );
};

export default Experience;
