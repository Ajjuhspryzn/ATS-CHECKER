import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, FileText, CheckCircle, Zap, Shield, BarChart3, Upload, Star, ChevronRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const LandingPage = () => {
  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, -50]);
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-red-500/30 text-sm font-semibold text-red-600 dark:text-red-400 mb-8 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="relative flex h-3 w-3 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              ResumeIQ AI is now Live 2.0
            </motion.div>

            <motion.h1 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              The AI That Gets <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-orange-500 to-rose-600">
                  You Hired.
                </span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-red-400/20 dark:bg-red-500/30 -z-10 blur-sm transform -rotate-2"></span>
              </span>
            </motion.h1>

            <motion.p 
              className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Beat the ATS algorithms instantly. Our advanced AI scans, scores, and dynamically rewrites your resume to match exactly what top tech recruiters are searching for.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link to="/ats-score" className="w-full sm:w-auto btn-primary flex items-center justify-center gap-2 text-lg py-4 px-8 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-xl shadow-red-500/25 border border-transparent hover:border-white/20">
                <Upload className="w-5 h-5" />
                Upload Resume
              </Link>
              <button className="w-full sm:w-auto group flex items-center justify-center gap-2 text-lg py-4 px-8 rounded-xl bg-white dark:bg-[#111] text-slate-900 dark:text-white border border-slate-200 dark:border-[#333] hover:bg-slate-50 dark:hover:bg-[#222] transition-all shadow-sm">
                <PlayCircle className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
                See Demo
              </button>
            </motion.div>

            <motion.div 
              className="mt-10 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-white dark:border-black bg-slate-200 flex items-center justify-center text-xs font-bold ${i===4 ? 'bg-red-100 text-red-700' : ''}`}>
                    {i === 4 ? '1k+' : `U${i}`}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span>Loved by 10,000+ candidates</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div 
            className="flex-1 w-full max-w-lg lg:max-w-none relative perspective-1000"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Glowing orb behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-red-500/20 to-orange-500/20 blur-[80px] rounded-full -z-10 animate-blob"></div>
            
            <motion.div 
              className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl glass-card border border-white/40 dark:border-[#222]/50 shadow-2xl overflow-hidden group"
              whileHover={{ rotateY: -5, rotateX: 5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Fake UI Header */}
              <div className="h-12 bg-slate-100/80 dark:bg-[#111]/80 border-b border-slate-200 dark:border-[#222] flex items-center px-4 gap-2 backdrop-blur-md">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                <div className="ml-4 text-xs font-mono text-slate-500">Analysis_Report.pdf</div>
              </div>

              {/* Fake UI Content */}
              <div className="p-6 h-full flex flex-col relative bg-white/50 dark:bg-black/50">
                {/* Scanning Laser Effect */}
                {mounted && (
                  <motion.div 
                    className="absolute left-0 w-full h-[2px] bg-red-400 shadow-[0_0_15px_rgba(239,68,68,0.8)] z-20"
                    animate={{ top: ['10%', '90%', '10%'] }}
                    transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
                  />
                )}

                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="w-32 h-6 bg-slate-200 dark:bg-[#222] rounded mb-2"></div>
                    <div className="w-48 h-4 bg-slate-200 dark:bg-[#222] rounded opacity-60"></div>
                  </div>
                  
                  {/* Score Circular Progress Ring */}
                  <div className="relative w-20 h-20">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-slate-200 dark:text-[#222]" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <motion.path 
                        className="text-red-500" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        stroke="currentColor" 
                        fill="none" 
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        initial={{ strokeDasharray: "0, 100" }}
                        animate={{ strokeDasharray: "92, 100" }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-xl font-bold text-slate-800 dark:text-white">92</span>
                      <span className="text-[8px] text-slate-500 uppercase tracking-wider">ATS Score</span>
                    </div>
                  </div>
                </div>

                {/* Animated Keywords */}
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-[#222]">
                    <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">Missing Keywords</span>
                    <span className="px-2 py-0.5 rounded text-xs bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">High Impact</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Kubernetes', 'GraphQL', 'System Design'].map((kw, i) => (
                      <motion.span 
                        key={i}
                        className="px-3 py-1 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 border border-red-200 dark:border-red-800/50 rounded-full text-xs font-medium cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                      >
                        + Add "{kw}"
                      </motion.span>
                    ))}
                  </div>

                  {/* AI Rewrite Example */}
                  <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/10 dark:to-orange-900/10 border border-red-100 dark:border-red-800/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-10">
                      <Zap className="w-12 h-12 text-red-500" />
                    </div>
                    <div className="text-xs font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> AI Enhancement Suggestion
                    </div>
                    <div className="text-xs text-slate-500 line-through mb-1">Worked on backend API using Node.js</div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      Designed scalable RESTful APIs using Node.js, improving system response time by 40%.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Badges */}
            <motion.div 
              className="absolute -right-4 top-1/4 glass-card px-4 py-3 rounded-xl border border-white/50 shadow-xl flex items-center gap-3 bg-white/80 dark:bg-[#111]/80"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><CheckCircle className="w-5 h-5" /></div>
              <div>
                <div className="text-xs text-slate-500">Readability</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">Excellent</div>
              </div>
            </motion.div>

            <motion.div 
              className="absolute -left-6 bottom-1/4 glass-card px-4 py-3 rounded-xl border border-white/50 shadow-xl flex items-center gap-3 bg-white/80 dark:bg-[#111]/80"
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><BarChart3 className="w-5 h-5" /></div>
              <div>
                <div className="text-xs text-slate-500">Keyword Match</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">88%</div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-12 border-y border-slate-200/50 dark:border-[#222]/50 bg-white/30 dark:bg-[#050505]/30 backdrop-blur-sm z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Our users get hired at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Apple'].map((company, i) => (
              <div key={i} className="text-xl md:text-2xl font-bold font-sans tracking-tight hover:text-red-500 transition-colors cursor-pointer">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Analysis Features */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-red-500 tracking-wider uppercase mb-3">Core Features</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Precision Engineering for your Career
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Stop guessing what recruiters want. Our AI mimics the exact algorithms used by Fortune 500 ATS software.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                icon: <BarChart3 className="w-8 h-8 text-blue-500" />,
                title: "Deep ATS Scoring",
                desc: "We analyze readability, keyword density, and formatting issues that usually trigger auto-rejections.",
                color: "bg-blue-500/10 border-blue-500/20"
              },
              {
                icon: <FileText className="w-8 h-8 text-red-500" />,
                title: "Role-Specific ATS Scoring",
                desc: "Check your resume score against specific job roles. Keywords for a Frontend Dev differ from a Backend Dev.",
                color: "bg-red-500/10 border-red-500/20"
              },
              {
                icon: <Zap className="w-8 h-8 text-amber-500" />,
                title: "AI Resume Rewrite",
                desc: "Turn weak bullet points into powerful achievement-driven statements with our Gemini-powered AI assistant.",
                color: "bg-amber-500/10 border-amber-500/20"
              },
              {
                icon: <Shield className="w-8 h-8 text-purple-500" />,
                title: "Mistake Detection",
                desc: "Catch hidden grammar issues, weak action verbs, and inconsistent dates before a human recruiter does.",
                color: "bg-purple-500/10 border-purple-500/20"
              },
              {
                icon: <CheckCircle className="w-8 h-8 text-emerald-500" />,
                title: "Skill Gap Analysis",
                desc: "Compare your resume against industry benchmarks for roles like Data Scientist or Cloud Engineer.",
                color: "bg-emerald-500/10 border-emerald-500/20"
              },
              {
                icon: <Star className="w-8 h-8 text-pink-500" />,
                title: "Interview Prep",
                desc: "Generate personalized technical and behavioral interview questions based entirely on your resume content.",
                color: "bg-pink-500/10 border-pink-500/20"
              },
              {
                icon: <FileText className="w-8 h-8 text-cyan-500" />,
                title: "Job Description Match",
                desc: "Paste any JD and instantly see what skills you are missing. Generate targeted resume versions in seconds.",
                color: "bg-cyan-500/10 border-cyan-500/20"
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-indigo-500" />,
                title: "Portfolio Analyzer",
                desc: "AI analysis of your GitHub profile and personal portfolio site to ensure they align with your resume.",
                color: "bg-indigo-500/10 border-indigo-500/20"
              }
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50/50 dark:from-[#111] dark:to-black/50 rounded-2xl border border-slate-200 dark:border-[#222]/50 transition-all duration-300 group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:group-hover:shadow-[0_8px_30px_rgba(239,68,68,0.1)] group-hover:-translate-y-1"></div>
                <div className="relative p-8 h-full flex flex-col">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 border ${feature.color} transition-transform group-hover:scale-110`}>
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                    {feature.desc}
                  </p>
                  <div className="flex items-center text-sm font-semibold text-red-500 group-hover:text-red-600 dark:group-hover:text-red-400 cursor-pointer w-fit">
                    Learn more <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="relative rounded-3xl overflow-hidden glass-card border border-red-500/20 shadow-2xl bg-gradient-to-br from-black to-[#111] text-center py-16 px-8 sm:px-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Background Glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/30 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/30 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to get 5x more interviews?</h2>
              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Join thousands of job seekers who cracked the ATS algorithm and landed offers at top tech companies.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link to="/signup" className="btn-primary text-lg py-4 px-10 rounded-xl bg-red-600 hover:bg-red-500 w-full sm:w-auto shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)]">
                  Start for Free
                </Link>
                <span className="text-slate-400 text-sm sm:ml-4 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-red-400" /> No credit card required
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
