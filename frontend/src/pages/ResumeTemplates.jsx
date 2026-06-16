import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, LayoutTemplate, Star } from 'lucide-react';

const ResumeTemplates = () => {
  const templates = [
    {
      id: 1,
      name: "The Executive",
      category: "Professional",
      color: "bg-slate-800",
      popular: true,
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Modern Tech",
      category: "Creative",
      color: "bg-indigo-600",
      popular: false,
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Minimalist Clean",
      category: "Simple",
      color: "bg-emerald-600",
      popular: true,
      image: "https://images.unsplash.com/photo-1586282391129-76a6df230234?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Data Driven",
      category: "Analytical",
      color: "bg-blue-600",
      popular: false,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 5,
      name: "Startup Founder",
      category: "Bold",
      color: "bg-red-500",
      popular: false,
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 6,
      name: "Classic Academic",
      category: "Traditional",
      color: "bg-slate-600",
      popular: false,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  const [activeTemplate, setActiveTemplate] = useState(null);
  const [notification, setNotification] = useState('');

  const handleAction = (action, name) => {
    setNotification(`${action} '${name}' template...`);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      {notification && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl animate-fade-in-up">
          {notification}
        </div>
      )}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center justify-center p-3 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-2xl mb-6">
          <LayoutTemplate className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
          ATS-Optimized <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Templates</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Choose from our collection of professionally designed templates proven to pass Applicant Tracking Systems with flying colors.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-10 overflow-x-auto pb-4">
        {['All', 'Professional', 'Creative', 'Simple', 'Analytical'].map((cat, i) => (
          <button key={i} className={`px-5 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${i === 0 ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-[#111] text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#222]'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((template, index) => (
          <motion.div 
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative rounded-3xl overflow-hidden glass-card border border-slate-200 dark:border-[#333] hover:border-red-500/50 transition-all duration-300 shadow-sm hover:shadow-xl"
          >
            {template.popular && (
              <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-lg">
                <Star className="w-3 h-3 fill-current" /> Popular
              </div>
            )}
            
            {/* Image mock area with overlay */}
            <div className="h-64 relative overflow-hidden bg-slate-100 dark:bg-[#0a0a0a]">
              {/* Fallback pattern if image is missing/broken */}
              <div className={`absolute inset-0 opacity-10 ${template.color} mask-diagonal-stripes`}></div>
              
              {/* Mock Resume Structure Display */}
              <div className="absolute inset-8 bg-white dark:bg-slate-900 shadow-xl rounded-sm p-4 flex flex-col gap-2 transform group-hover:scale-105 transition-transform duration-500">
                <div className={`w-1/3 h-4 ${template.color} rounded-sm opacity-80`}></div>
                <div className="w-1/4 h-2 bg-slate-300 dark:bg-slate-700 rounded-sm mb-2"></div>
                <div className="w-full h-px bg-slate-200 dark:bg-slate-800 my-1"></div>
                <div className="w-1/5 h-2.5 bg-slate-400 dark:bg-slate-600 rounded-sm mt-2"></div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-sm"></div>
                <div className="w-5/6 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-sm"></div>
                <div className="w-4/5 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-sm"></div>
                <div className="w-1/5 h-2.5 bg-slate-400 dark:bg-slate-600 rounded-sm mt-2"></div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-sm"></div>
                <div className="w-3/4 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-sm"></div>
              </div>

              {/* Hover Actions */}
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
                <button 
                  onClick={() => handleAction('Previewing', template.name)}
                  className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleAction('Downloading', template.name)}
                  className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{template.category}</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{template.name}</h3>
              <button 
                onClick={() => handleAction('Applying', template.name)}
                className="w-full py-2.5 bg-slate-100 dark:bg-[#111] hover:bg-red-500 hover:text-white text-slate-700 dark:text-slate-300 rounded-xl font-medium transition-colors border border-transparent dark:border-[#333]"
              >
                Use Template
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ResumeTemplates;
