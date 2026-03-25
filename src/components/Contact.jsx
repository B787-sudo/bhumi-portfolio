import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Briefcase } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const ContactInfo = ({ Icon, label, value, href }) => (
   <a
      href={href}
      className="group flex items-center gap-6 p-6 rounded-3xl glass-card border-white/5 hover:border-indigo-500/20 transition-all hover:-translate-y-1 relative"
   >
      <div className="p-4 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
         <Icon size={24} />
      </div>
      <div className="space-y-1">
         <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">{label}</p>
         <p className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight italic">{value}</p>
      </div>

      <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
   </a>
);

const Contact = () => {
   return (
      <SectionWrapper id="contact" className="py-32">
         <div className="text-center mb-16 space-y-4">
            <h2 className="section-heading mx-auto">Get In Touch</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
               I'm currently looking for new opportunities and internships.
               If you'd like to collaborate or just say hi, feel free to drop a message!
            </p>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            <div className="space-y-6">
               <div className="glass-card p-12 space-y-12">
                  <div className="space-y-4 border-b border-white/5 pb-8 italic">
                     <h3 className="text-4xl font-black text-indigo-400 tracking-tighter">Let's build <br />something great.</h3>
                     <p className="text-slate-400 font-medium">I'm available for freelance work and full-time roles.</p>
                  </div>

                  <div className="space-y-4">
                     <ContactInfo
                        Icon={Mail}
                        label="Email Me"
                        value="musalebhumi44@gmail.com"
                        href="mailto:bhumi.musale@example.com"
                     />
                     <ContactInfo
                        Icon={Phone}
                        label="Call Me"
                        value="+91 8879565769"
                        href="tel:+918879565769"
                     />
                     <ContactInfo
                        Icon={MapPin}
                        label="Location"
                        value="Mumbai, India"
                        href="#"
                     />
                  </div>
               </div>
            </div>

            <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="glass-card p-12 relative overflow-hidden group shadow-2xl "
            >
               <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-600/10 blur-[100px] rounded-full group-hover:bg-indigo-600/20 transition-colors"></div>

               <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-slate-400 font-black ml-1">Your Name</label>
                        <input
                           type="text"
                           placeholder="John Doe"
                           className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium italic"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-slate-400 font-black ml-1">Your Email</label>
                        <input
                           type="email"
                           placeholder="john@example.com"
                           className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium italic"
                        />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-slate-400 font-black ml-1">Project Category</label>
                     <div className="flex flex-wrap gap-2 pt-1">
                        {["Full Stack", "AI/ML", "UI Design", "Mobile Dev"].map((cat, i) => (
                           <button key={i} type="button" className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 text-sm font-bold transition-all uppercase tracking-tight italic">
                              {cat}
                           </button>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-slate-400 font-black ml-1">Your Message</label>
                     <textarea
                        rows="4"
                        placeholder="Tell me about your vision..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium italic resize-none"
                     ></textarea>
                  </div>

                  <button className="btn-primary w-full flex items-center justify-center gap-3 py-4 shadow-indigo-500/20 group uppercase tracking-widest font-black italic">
                     Send Message
                     <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
               </form>
            </motion.div>

         </div>
      </SectionWrapper>
   );
};

export default Contact;
