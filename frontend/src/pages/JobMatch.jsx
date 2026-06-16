import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Target, Check, X, ArrowRight, Zap, Briefcase } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { api } from '../services/api';
const JobMatch = () => {
  const [jdText, setJdText] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [isRewriting, setIsRewriting] = useState(false);
  const [rewrittenResume, setRewrittenResume] = useState(null);

  const handleAnalyze = async () => {
    if (!jdText.trim() || !resumeText.trim()) return;
    setIsAnalyzing(true);
    
    try {
      const data = await api.jobMatch(resumeText, jdText);
      setResults({
        matchPercentage: data.match_percentage,
        matched: data.matched_skills,
        missing: data.missing_skills,
        suggestions: data.suggestions
      });
    } catch (error) {
      console.error("Error calling AI API:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAutoRewrite = async () => {
    setIsRewriting(true);
    try {
      const data = await api.rewriteResume(resumeText, jdText);
      setRewrittenResume(data);
    } catch (error) {
      console.error("Error calling AI API:", error);
    } finally {
      setIsRewriting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Job Description Match</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Paste your resume and the job description. We'll cross-reference them to find exact missing keywords.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Area */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 rounded-3xl flex flex-col h-[700px]">
          <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white font-semibold">
            <Briefcase className="w-5 h-5 text-red-500" />
            Paste Your Resume
          </div>
          <textarea 
            className="flex-1 w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-xl p-4 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none font-sans text-sm mb-6"
            placeholder="Paste your resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          ></textarea>

          <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white font-semibold">
            <FileText className="w-5 h-5 text-red-500" />
            Paste Job Description
          </div>
          <textarea 
            className="flex-1 w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-xl p-4 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none font-sans text-sm"
            placeholder="e.g. We are looking for a Senior Frontend Developer with 5+ years of experience in React..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
          ></textarea>
          
          <div className="mt-6 flex justify-end">
            <button 
              className="btn-primary w-full md:w-auto flex justify-center items-center gap-2"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !jdText.trim() || !resumeText.trim()}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Target className="w-5 h-5" />
                  Analyze Match
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Area */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl overflow-hidden h-[700px] flex flex-col bg-slate-50/50 dark:bg-[#0a0a0a]">
          {!results ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-500">
              <Target className="w-16 h-16 mb-4 text-slate-300 dark:text-[#333]" />
              <p>Paste a job description and click analyze to see your keyword coverage and match score.</p>
            </div>
          ) : rewrittenResume ? (
            <div className="flex-1 overflow-y-auto p-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6 text-emerald-500" /> Auto-Tailored Resume
              </h3>
              <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 rounded-xl p-6 mb-6">
                <p className="whitespace-pre-wrap text-slate-800 dark:text-slate-200 text-sm font-sans leading-relaxed">
                  {rewrittenResume.rewritten_resume}
                </p>
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-3">Strategic Adjustments Made:</h4>
              <ul className="space-y-3 mb-8">
                {rewrittenResume.key_changes.map((change, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" /> {change}
                  </li>
                ))}
              </ul>
              <button onClick={() => setRewrittenResume(null)} className="btn-secondary w-full">Back to Match Results</button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto">
              <div className="p-8 bg-gradient-to-b from-red-500/10 to-transparent border-b border-slate-200 dark:border-[#222]">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Match Score</h2>
                  <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                    {results.matchPercentage}%
                  </div>
                </div>
                <div className="mt-4 w-full h-2 bg-slate-200 dark:bg-[#333] rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-red-500 to-orange-500" 
                    initial={{ width: 0 }} 
                    animate={{ width: `${results.matchPercentage}%` }} 
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Missing Keywords */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <X className="w-5 h-5 text-red-500" /> Missing Hard Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {results.missing.map((kw, i) => (
                      <motion.span 
                        key={i} 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-3 py-1.5 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg text-sm font-medium flex items-center gap-1 cursor-pointer hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors shadow-sm"
                      >
                        <X className="w-3 h-3" /> {kw}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Matched Keywords */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Check className="w-5 h-5 text-emerald-500" /> Matched Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {results.matched.map((kw, i) => (
                      <motion.span 
                        key={i} 
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 rounded-lg text-sm font-medium flex items-center gap-1 shadow-sm"
                      >
                        <Check className="w-3 h-3" /> {kw}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* AI Suggestions */}
                <div className="bg-slate-100 dark:bg-[#111] rounded-2xl p-5 border border-slate-200 dark:border-[#222]">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" /> AI Suggestions
                  </h3>
                  <ul className="space-y-3">
                    {results.suggestions.map((sug, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                        <ArrowRight className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                        {sug}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={handleAutoRewrite} 
                    disabled={isRewriting}
                    className="mt-5 w-full btn-secondary text-sm flex items-center justify-center gap-2 border-emerald-500/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                  >
                    {isRewriting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                        Generating Tailored Resume...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" /> Auto-Rewrite Resume for this JD
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default JobMatch;
