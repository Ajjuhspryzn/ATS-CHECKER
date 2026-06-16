import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit3, CheckCircle, ChevronDown, Zap, FileText } from 'lucide-react';
import { supabase } from '../supabaseClient';

const RewriteAssistant = () => {
  const [originalText, setOriginalText] = useState('');
  const [sectionType, setSectionType] = useState('experience');
  const [isRewriting, setIsRewriting] = useState(false);
  const [result, setResult] = useState(null);

  const handleRewrite = async () => {
    if (!originalText.trim()) return;
    setIsRewriting(true);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;

      const response = await fetch('http://localhost:8000/api/rewrite-section', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ original_text: originalText, section_type: sectionType })
      });
      
      if (!response.ok) {
        if (response.status === 401) throw new Error("Unauthorized. Please log in.");
        throw new Error("Failed to rewrite content");
      }
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("API error", error);
    } finally {
      setIsRewriting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Resume Rewrite Assistant</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Transform weak bullet points into impactful, metric-driven achievements tailored for ATS systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Area */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 rounded-3xl flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold">
              <FileText className="w-5 h-5 text-red-500" />
              Original Content
            </div>
            <div className="relative group w-48">
              <select 
                className="w-full appearance-none bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] text-sm text-slate-900 dark:text-white font-medium py-2 pl-3 pr-8 rounded-lg outline-none focus:border-red-500 transition-colors"
                value={sectionType}
                onChange={(e) => setSectionType(e.target.value)}
              >
                <option value="experience">Work Experience</option>
                <option value="summary">Professional Summary</option>
                <option value="education">Education / Projects</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            </div>
          </div>
          
          <textarea 
            className="flex-1 w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-xl p-4 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none font-sans text-base leading-relaxed"
            placeholder="e.g. Worked with the engineering team to build a new feature for the app..."
            value={originalText}
            onChange={(e) => setOriginalText(e.target.value)}
          ></textarea>
          
          <div className="mt-6 flex justify-end">
            <button 
              className="btn-primary w-full md:w-auto flex justify-center items-center gap-2"
              onClick={handleRewrite}
              disabled={isRewriting || !originalText.trim()}
            >
              {isRewriting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Rewriting...
                </>
              ) : (
                <>
                  <Edit3 className="w-5 h-5" />
                  AI Rewrite
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Area */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl overflow-hidden h-[600px] flex flex-col bg-slate-50/50 dark:bg-[#0a0a0a]">
          {!result ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-500">
              <Zap className="w-16 h-16 mb-4 text-slate-300 dark:text-[#333]" />
              <p>Paste a section of your resume and click Rewrite to see the AI magic.</p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute -top-4 -right-4 opacity-10">
                  <Zap className="w-24 h-24 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> Optimized Rewrite
                </h3>
                <p className="text-slate-900 dark:text-white font-medium text-lg leading-relaxed relative z-10">
                  {result.rewritten_text}
                </p>
                <div className="mt-4 pt-4 border-t border-emerald-500/20 relative z-10 flex justify-end">
                   <button className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 transition-colors">
                      Copy to Clipboard
                   </button>
                </div>
              </div>

              <div className="bg-slate-100 dark:bg-[#111] rounded-2xl p-5 border border-slate-200 dark:border-[#222]">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Why is this better?</h3>
                <ul className="space-y-3">
                  {result.improvements.map((imp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                      {imp}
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

export default RewriteAssistant;
