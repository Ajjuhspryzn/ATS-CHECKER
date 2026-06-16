import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Briefcase, FileText, UploadCloud, Edit3, CheckCircle2, Star, Clock } from 'lucide-react';

const Profile = () => {
  const [user] = useState({
    name: "Alex Developer",
    title: "Senior Frontend Engineer",
    location: "San Francisco, CA (Remote)",
    email: "alex.dev@example.com",
    about: "Passionate engineer with 5+ years building scalable web apps and leading cross-functional teams. I focus on delivering excellent user experiences and clean, maintainable code.",
    targetRoles: ["Senior Frontend Engineer", "Full Stack Developer", "Tech Lead"],
    skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL"]
  });

  const resumes = [
    { id: 1, name: "Alex_Resume_Frontend_2024.pdf", date: "Oct 12, 2024", isDefault: true, score: 92 },
    { id: 2, name: "Alex_Resume_FullStack_v2.pdf", date: "Sep 28, 2024", isDefault: false, score: 85 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">My Profile</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Manage your personal information and resume library.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Personal Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1 space-y-8">
          <div className="glass-card p-6 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-red-500 to-orange-500"></div>
            
            <div className="relative pt-8 flex flex-col items-center">
              <div className="w-24 h-24 bg-white dark:bg-[#111] rounded-full border-4 border-white dark:border-[#1a1a1a] flex items-center justify-center text-red-500 shadow-xl mb-4 z-10">
                <User className="w-10 h-10" />
              </div>
              
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
              <p className="text-slate-500 font-medium mb-4">{user.title}</p>
              
              <div className="w-full space-y-3 mt-4 pt-6 border-t border-slate-200 dark:border-[#333]">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <Mail className="w-4 h-4 text-slate-400" /> {user.email}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400" /> {user.location}
                </div>
              </div>
              
              <button className="mt-6 w-full btn-secondary text-sm flex items-center justify-center gap-2">
                <Edit3 className="w-4 h-4" /> Edit Profile
              </button>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-red-500" /> Target Roles
            </h3>
            <div className="flex flex-wrap gap-2">
              {user.targetRoles.map((role, i) => (
                <span key={i} className="px-3 py-1 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/30 rounded-lg text-sm font-medium">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column - Resumes & About */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-8">
          
          <div className="glass-card p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Professional Summary</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {user.about}
            </p>
            
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Top Skills</h4>
              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-[#111] border border-slate-200 dark:border-[#333] text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">My Resumes</h3>
              <button className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
                <UploadCloud className="w-4 h-4" /> Upload New
              </button>
            </div>
            
            <div className="space-y-4">
              {resumes.map((resume) => (
                <div key={resume.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${resume.isDefault ? 'bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-900/30' : 'bg-slate-50 dark:bg-[#111] border-slate-200 dark:border-[#333]'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${resume.isDefault ? 'bg-red-100 dark:bg-red-900/30 text-red-600' : 'bg-slate-200 dark:bg-[#222] text-slate-500'}`}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-slate-900 dark:text-white">{resume.name}</h4>
                        {resume.isDefault && <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 text-xs font-bold rounded uppercase flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Default</span>}
                      </div>
                      <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3" /> Updated {resume.date}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center justify-end gap-1">
                        <Star className="w-3 h-3 text-amber-500" /> ATS Score
                      </div>
                      <div className="text-lg font-bold text-emerald-500">{resume.score}/100</div>
                    </div>
                    <button className="text-slate-400 hover:text-red-500 transition-colors p-2">
                      <Edit3 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
