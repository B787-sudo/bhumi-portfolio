import SectionWrapper from './SectionWrapper';
import { User, Server, Database, BrainCircuit, GraduationCap } from 'lucide-react';

const AboutFeature = ({ Icon, title, desc }) => (
  <div className="flex gap-4 p-6 glass-card border-none hover:bg-white/10 transition-colors group">
    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform h-fit">
      <Icon size={24} />
    </div>
    <div>
      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{title}</h3>
      <p className="text-slate-400 font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);

const About = () => {
  return (
    <SectionWrapper id="about" className="py-32">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        
        <div className="flex-1 space-y-6">
          <h2 className="section-heading">About Me</h2>
          <p className="text-xl text-slate-300 leading-relaxed font-medium">
            I'm a passionate <span className="text-white font-bold underline decoration-indigo-500 underline-offset-4">Information Technology student</span> and aspiring Software Developer based in Mumbai. 
            I love turning complex problems into simple, elegant, and scalable solutions.
          </p>
          <p className="text-lg text-slate-400 leading-relaxed">
            With a solid foundation in both frontend and backend development, along with a keen interest in Machine Learning, 
            I bridge the gap between AI and beautiful user experiences. I thrive in collaborative environments 
            and am constantly learning new technologies to stay at the forefront of innovation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
             <AboutFeature 
                Icon={GraduationCap} 
                title="IT Student" 
                desc="Pursuing excellence in Information Technology." 
             />
             <AboutFeature 
                Icon={BrainCircuit} 
                title="AI Enthusiast" 
                desc="Building intelligent apps with modern ML frameworks." 
             />
             <AboutFeature 
                Icon={Server} 
                title="Backend Dev" 
                desc="Creating robust APIs with Node.js and Flask." 
             />
             <AboutFeature 
                Icon={Database} 
                title="Database Mgmt" 
                desc="Experience with MySQL, SQLite and data modeling." 
             />
          </div>
        </div>

        <div className="flex-1 w-full lg:max-w-md">
           <div className="relative glass-card p-8 group border-indigo-500/20">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity"></div>
              
              <div className="relative space-y-8">
                 <div className="flex justify-between items-end border-b border-white/10 pb-4">
                    <h3 className="text-4xl font-black text-white italic">"Logic over Luck"</h3>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex justify-between text-sm uppercase tracking-widest text-slate-400 font-bold">
                       <span>Quick Info</span>
                    </div>
                    <ul className="space-y-3 text-slate-300 font-medium">
                       <li className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                          <span className="text-slate-400">Name</span>
                          <span className="text-white">Bhumi Musale</span>
                       </li>
                       <li className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                          <span className="text-slate-400">Education</span>
                          <span className="text-indigo-400 text-right">B.E in Information Tech</span>
                       </li>
                       <li className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                          <span className="text-slate-400">Location</span>
                          <span className="text-white">Mumbai, India</span>
                       </li>
                    </ul>
                 </div>
                 
                 <div className="pt-4">
                    <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 flex items-center justify-between group-hover:bg-indigo-500/20 transition-colors">
                       <span className="text-slate-300 font-bold">Years of Learning</span>
                       <span className="text-3xl font-black text-indigo-400">3+</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default About;
