import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, AlertCircle, BookOpen, ChevronRight, Briefcase } from 'lucide-react';
import { supabase } from '../supabaseClient';

const SkillGap = () => {
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!resumeText.trim() || !targetRole.trim()) return;
    setIsAnalyzing(true);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;

      const response = await fetch('http://localhost:8000/api/career-recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ resume_text: resumeText, target_role: targetRole })
      });
      
      if (!response.ok) {
        if (response.status === 401) throw new Error("Unauthorized. Please log in.");
        throw new Error("Failed to analyze career data");
      }
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("API error", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Skill Gap & Career Analysis</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Discover what's holding you back from your dream role and get actionable steps to bridge the gap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Area */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card p-6 rounded-3xl">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-red-500" /> Target Role
            </label>
            <input 
              type="text"
              className="w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-xl p-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/50"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Data Scientist"
            />
            
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 mt-6 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-red-500" /> Resume Content
            </label>
            <textarea 
              className="w-full h-64 bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-xl p-3 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none text-sm"
              placeholder="Paste your entire resume here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            ></textarea>
            
            <button 
              className="btn-primary w-full mt-6 flex justify-center items-center gap-2 py-3"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !resumeText.trim() || !targetRole.trim()}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Compass className="w-5 h-5" />
                  Analyze Career Path
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Area */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-8">
          {!result ? (
            <div className="glass-card rounded-3xl h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center text-slate-500 bg-slate-50/50 dark:bg-[#0a0a0a]">
              <Compass className="w-16 h-16 mb-4 text-slate-300 dark:text-[#333]" />
              <p>Analyze your resume against a target role to map out your career progression.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              
              {/* Top Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
                  <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">Estimated Level</h3>
                  <p className="text-3xl font-black text-slate-900 dark:text-white">{result.current_level}</p>
                </div>
                
                <div className="glass-card p-6 rounded-3xl">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Recommended Pivots</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.recommended_roles.map((role, i) => (
                      <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Missing Skills */}
              <div className="glass-card p-6 rounded-3xl">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-500" /> Critical Skill Gaps
                </h3>
                <div className="space-y-4">
                  {result.missing_critical_skills.map((skillObj, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-200 dark:border-[#222] bg-white dark:bg-[#0f0f0f] hover:border-amber-500/30 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-900 dark:text-white text-lg">{skillObj.skill}</h4>
                        <span className="px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded text-xs font-bold uppercase tracking-wider">
                          High Priority
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{skillObj.importance}</p>
                      <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded-lg w-fit">
                        <BookOpen className="w-4 h-4" />
                        {skillObj.learning_resource}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Steps */}
              <div className="glass-card p-6 rounded-3xl bg-gradient-to-b from-slate-50 to-white dark:from-[#111] dark:to-black">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Action Plan</h3>
                <ul className="space-y-4">
                  {result.next_steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold flex-shrink-0 shadow-lg shadow-red-500/30 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-medium pt-1">{step}</p>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SkillGap;
