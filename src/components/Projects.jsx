import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Laptop, Database, Cpu, Sparkles, Shield, BarChart3, SearchCode } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const projectsData = [
  {
    title: "Projexia",
    description: "AI-Powered Academic Project Management System featuring AI project recommendations, role-based access control, and a comprehensive submission workflow.",
    tech: ["React", "Node.js", "MySQL", "Gemini API"],
    github: "https://github.com/B787-sudo/Projexia",
    live: "#",
    icon: Sparkles,
    imageColor: "from-indigo-500 via-purple-500 to-pink-500",
    featured: true,
    features: [
      { icon: Sparkles, text: "AI Recommendations" },
      { icon: Shield, text: "RBAC (Student/Mentor)" },
      { icon: BarChart3, text: "Progress Dashboard" },
      { icon: SearchCode, text: "Plagiarism Awareness" }
    ]
  },
  {
    title: "SmartLease",
    description: "A comprehensive rental agreement system featuring role-based dashboards for landlords and tenants, ensuring a seamless leasing process.",
    tech: ["React", "Node.js", "MySQL", "Tailwind"],
    github: "https://github.com/B787-sudo/smartlease-project",
    live: "#",
    icon: Laptop,
    imageColor: "from-purple-600 to-indigo-600"
  },
  {
    title: "Expense Tracker",
    description: "Multi-functional streamlit application for tracking daily expenses with interactive data visualizations and detailed financial analytics.",
    tech: ["Streamlit", "Python", "Pandas", "Matplotlib"],
    github: "https://github.com/B787-sudo/Expense-Tracker",
    live: "#",
    icon: Database,
    imageColor: "from-blue-500 to-indigo-400"
  },
  {
    title: "Diabetes Prediction",
    description: "Machine Learning model achieving 82% accuracy in predicting diabetes risk based on medical data, highlighting potential health concerns early.",
    tech: ["Python", "Scikit-Learn", "Machine Learning"],
    github: "https://github.com/B787-sudo/Project-Diabetes-Prediction-",
    live: "#",
    icon: Cpu,
    imageColor: "from-indigo-400 to-purple-400"
  }
];

const ProjectCard = ({ title, description, tech, github, live, icon: Icon, imageColor, index, featured, features }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className={`glass-card overflow-hidden group flex flex-col transition-all duration-500 ${featured
        ? 'md:col-span-2 border-indigo-500/30 shadow-[0_0_50px_-12px_rgba(99,102,241,0.2)]'
        : 'border-white/5 hover:border-white/10'
        }`}
    >
      <div className={`relative ${featured ? 'h-72 md:h-80' : 'h-56'} w-full bg-gradient-to-br ${imageColor} flex items-center justify-center p-12 overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
        <Icon size={featured ? 180 : 120} className="text-white/20 absolute -bottom-10 -right-10 transform -rotate-12 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-700" />

        {featured && (
          <div className="absolute top-6 left-6 z-20">
            <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <Sparkles size={12} className="text-yellow-400" /> Featured Project
            </span>
          </div>
        )}

        <div className="z-10 bg-white/10 backdrop-blur-3xl p-6 rounded-3xl border border-white/20 shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
          <Icon size={featured ? 80 : 64} className="text-white drop-shadow-2xl" />
        </div>
      </div>

      <div className={`p-8 md:p-10 flex flex-col flex-1 h-full ${featured ? 'md:grid md:grid-cols-2 md:gap-12' : ''}`}>
        <div className="flex flex-col h-full">
          <h3 className={`${featured ? 'text-3xl md:text-4xl' : 'text-2xl'} font-black text-white mb-3 group-hover:text-indigo-400 transition-colors uppercase tracking-tight italic`}>{title}</h3>
          <p className={`${featured ? 'text-lg md:text-xl' : 'text-slate-400'} text-slate-400 font-medium mb-6 leading-relaxed`}>{description}</p>

          <div className="flex flex-wrap gap-2 mb-8 mt-auto">
            {tech.map((t, i) => (
              <span key={i} className="text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {t}
              </span>
            ))}
          </div>

          {!featured && (
            <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
              <a href={github} className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-all border border-white/10">
                <Github size={18} /> Code
              </a>
              <a href={live} className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/25 text-white font-bold text-sm transition-all">
                <ExternalLink size={18} /> Demo
              </a>
            </div>
          )}
        </div>

        {featured && (
          <div className="flex flex-col justify-between mt-8 md:mt-0">
            <div className="grid grid-cols-2 gap-4 h-fit">
              {features.map((feat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3 group/feat hover:bg-white/10 transition-colors">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 w-fit group-hover/feat:scale-110 transition-transform">
                    <feat.icon size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-300">{feat.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 border-t border-white/5 pt-8 mt-8 md:mt-auto">
              <a href={github} className="flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-black text-sm transition-all border border-white/10 uppercase tracking-widest italic">
                <Github size={20} /> View Github
              </a>
              <a href={live} className="flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-xl hover:shadow-indigo-500/40 text-white font-black text-sm transition-all uppercase tracking-widest italic">
                <ExternalLink size={20} /> Live Demo
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <SectionWrapper id="projects" className="py-32">
      <div className="text-center mb-16 space-y-4">
        <h2 className="section-heading mx-auto">Featured Works</h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
          A showcase of my recent academic and personal projects,
          ranging from AI-driven platforms to robust management systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} {...project} index={index} />
        ))}
      </div>

      <div className="mt-20 p-12 glass-card border-dashed border-indigo-500/30 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative overflow-hidden group">
        <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="space-y-2 relative z-10">
          <h3 className="text-2xl font-black text-white uppercase italic tracking-tight">Want to see more projects?</h3>
          <p className="text-slate-400 font-medium">I'm always working on something new. Check out my other repositories.</p>
        </div>
        <a 
          href="https://github.com/B787-sudo" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <button className="btn-primary flex items-center gap-2 px-10 relative z-10 font-black italic uppercase tracking-widest">
            <Github size={20} /> Explore GitHub
          </button>
        </a>
      </div>
    </SectionWrapper>
  );
};

export default Projects;
