import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { 
  Terminal, 
  Layers, 
  Server, 
  Database, 
  Wrench, 
  BrainCircuit, 
  Smartphone, 
  Monitor, 
  Settings, 
  GitBranch, 
  DatabaseZap, 
  FileSearch 
} from 'lucide-react';

const skillsData = [
  {
    category: "Languages",
    icon: Terminal,
    skills: ["Python", "JavaScript", "C++", "Java"],
    color: "from-blue-500 to-indigo-500"
  },
  {
    category: "Frontend",
    icon: Monitor,
    skills: ["React", "HTML5", "CSS3", "Tailwind CSS", "Flutter"],
    color: "from-indigo-500 to-purple-500"
  },
  {
    category: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "Flask", "Django"],
    color: "from-purple-500 to-pink-500"
  },
  {
    category: "Database",
    icon: Database,
    skills: ["MySQL", "SQLite", "MongoDB", "PostgreSQL"],
    color: "from-pink-500 to-rose-500"
  },
  {
    category: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Streamlit", "Postman", "VS Code"],
    color: "from-rose-500 to-orange-500"
  },
  {
    category: "Concepts",
    icon: BrainCircuit,
    skills: ["Machine Learning", "Data Visualization", "OOPs", "Data Structures"],
    color: "from-orange-500 to-amber-500"
  }
];

const SkillCard = ({ category, icon: Icon, skills, color, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="glass-card p-8 group border-white/5 hover:border-white/20 transition-all duration-300 relative overflow-hidden h-full flex flex-col"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 blur-[50px] transition-opacity duration-500`}></div>
      
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${color} flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-500/10`}>
        <Icon size={28} />
      </div>
      
      <h3 className="text-2xl font-black text-white mb-6 tracking-tight">{category}</h3>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {skills.map((skill, idx) => (
          <span 
            key={idx} 
            className="px-4 py-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-semibold hover:bg-white/10 hover:border-white/20 transition-all"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <SectionWrapper id="skills" className="py-32">
       <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
             <h2 className="section-heading">My Skills</h2>
             <p className="text-xl text-slate-400 font-medium">
                I've built a diverse toolkit that allows me to tackle problems 
                from multiple angles, from elegant frontends to intelligent backends.
             </p>
          </div>
          <div className="hidden md:block">
             <div className="flex -space-x-3">
                {[Layers, Server, DatabaseZap, BrainCircuit].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 rounded-full glass-card border-white/20 flex items-center justify-center text-indigo-400">
                    <Icon size={20} />
                  </div>
                ))}
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((item, index) => (
            <SkillCard key={index} {...item} index={index} />
          ))}
       </div>
    </SectionWrapper>
  );
};

export default Skills;
