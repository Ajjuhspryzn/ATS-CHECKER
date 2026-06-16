import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Check, X, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { supabase } from '../supabaseClient';

const initialMistakes = [
  {
    id: 1,
    original: "I worked on a big project using Java and made it faster.",
    issue: "Weak phrasing and lack of quantifiable impact.",
    correction: "Engineered a scalable Java-based architecture, optimizing processing speeds and improving overall system efficiency by 40%.",
    fixed: false,
    type: "grammar"
  },
  {
    id: 2,
    original: "Responsible for managing a team of 5 peoples.",
    issue: "Grammatical error ('peoples') and passive voice.",
    correction: "Directed and mentored a cross-functional team of 5 engineers to successfully deliver enterprise solutions.",
    fixed: false,
    type: "spelling"
  },
  {
    id: 3,
    original: "Helped with the database migration to AWS.",
    issue: "Passive verb ('Helped') lacks ownership.",
    correction: "Spearheaded the seamless migration of legacy on-premise databases to AWS cloud infrastructure, ensuring zero downtime.",
    fixed: false,
    type: "impact"
  }
];

const MistakeDetection = () => {
  const [text, setText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [mistakes, setMistakes] = useState([]);
  const [hasScanned, setHasScanned] = useState(false);

  const loadDemoText = () => {
    setText("I worked on a big project using Java and made it faster. Also, I was responsible for managing a team of 5 peoples. Finally, I helped with the database migration to AWS.");
    setHasScanned(false);
  };

  const handleScan = async () => {
    if (!text.trim()) return;
    setIsScanning(true);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;

      const response = await fetch('http://localhost:8000/api/auto-correct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ bullet_points: text })
      });
      
      if (!response.ok) {
        if (response.status === 401) throw new Error("Unauthorized. Please log in.");
        throw new Error("Failed to auto-correct mistakes");
      }
      
      const data = await response.json();
      const detectedMistakes = data.mistakes.map(m => ({
        id: m.id,
        original: m.original,
        issue: m.issue,
        correction: m.correction,
        type: m.type,
        fixed: false
      }));
      setMistakes(detectedMistakes);
      setHasScanned(true);
    } catch (error) {
      console.error("Error calling AI API:", error);
    } finally {
      setIsScanning(false);
    }
  };

  const handleFix = (id) => {
    const mistake = mistakes.find(m => m.id === id);
    if (mistake) {
      setText(prev => prev.replace(mistake.original, mistake.correction));
    }
    setMistakes(mistakes.map(m => m.id === id ? { ...m, fixed: true } : m));
  };

  const handleFixAll = () => {
    let newText = text;
    mistakes.forEach(m => {
      if (!m.fixed) {
        newText = newText.replace(m.original, m.correction);
      }
    });
    setText(newText);
    setMistakes(mistakes.map(m => ({ ...m, fixed: true })));
  };

  const allFixed = mistakes.length > 0 && mistakes.every(m => m.fixed);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">AI Mistake Auto-Correction</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Paste your resume bullet points. Our AI will detect grammatical errors, weak verbs, and poor phrasing, instantly upgrading them to high-level, standard professional English.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Area */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 rounded-3xl flex flex-col h-[700px]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold">
              <Shield className="w-5 h-5 text-red-500" />
              Resume Content
            </div>
            <div className="flex items-center gap-3">
              <button onClick={loadDemoText} className="text-xs font-semibold text-slate-500 hover:text-red-500 transition-colors">
                Load Demo Content
              </button>
              {hasScanned && (
                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full text-xs font-bold">
                  {mistakes.filter(m => !m.fixed).length} Issues Found
                </span>
              )}
            </div>
          </div>
          
          <div className="relative flex-1">
            <textarea 
              className="absolute inset-0 w-full h-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-xl p-4 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none font-sans leading-relaxed"
              placeholder="Paste a paragraph or bullet point from your resume here...&#10;&#10;e.g., 'I worked on a big project using Java and made it faster.'"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setHasScanned(false);
              }}
            ></textarea>
            
            {/* Simulated Live Fix Overlay - this shows the corrected text seamlessly blending in if we wanted to build a complex editor. For now, standard textarea. */}
          </div>
          
          <div className="mt-6 flex justify-end gap-4">
            {hasScanned && !allFixed && (
              <button 
                onClick={handleFixAll}
                className="btn-secondary w-full md:w-auto flex justify-center items-center gap-2 border-emerald-500/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
              >
                <Zap className="w-5 h-5" />
                Auto-Correct All
              </button>
            )}
            <button 
              className="btn-primary w-full md:w-auto flex justify-center items-center gap-2"
              onClick={handleScan}
              disabled={isScanning || !text.trim()}
            >
              {isScanning ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Scan for Errors
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Area */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl overflow-hidden h-[700px] flex flex-col bg-slate-50/50 dark:bg-[#0a0a0a]">
          {!hasScanned ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-500">
              <AlertCircle className="w-16 h-16 mb-4 text-slate-300 dark:text-[#333]" />
              <p>Scan your content to see detailed breakdown of grammatical errors and AI corrections.</p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {allFixed && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex flex-col items-center text-center mb-6"
                >
                  <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Perfect Professional English!</h3>
                  <p className="text-slate-600 dark:text-slate-400">All detected issues have been auto-corrected using high-level standard grammar and impactful vocabulary.</p>
                </motion.div>
              )}

              <AnimatePresence>
                {mistakes.map((mistake) => (
                  <motion.div 
                    key={mistake.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`relative p-5 rounded-2xl border transition-all duration-300 ${mistake.fixed ? 'bg-slate-100/50 dark:bg-[#111]/50 border-slate-200 dark:border-[#222]' : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/30 shadow-lg shadow-red-500/5'}`}
                  >
                    {!mistake.fixed ? (
                      <>
                        <div className="flex justify-between items-start mb-3">
                          <span className="px-2.5 py-1 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 rounded-md text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                            <X className="w-3 h-3" /> {mistake.type}
                          </span>
                        </div>
                        
                        <div className="mb-4">
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Original Issue:</p>
                          <p className="text-slate-800 dark:text-slate-200 font-serif italic border-l-2 border-red-400 pl-3">"{mistake.original}"</p>
                          <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {mistake.issue}</p>
                        </div>

                        <div className="mb-5 p-4 bg-white dark:bg-black rounded-xl border border-emerald-100 dark:border-emerald-900/30 relative">
                          <div className="absolute top-0 right-0 p-3 opacity-10 pointer-events-none">
                            <Zap className="w-8 h-8 text-emerald-500" />
                          </div>
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> AI Auto-Correction (High-Level English):
                          </p>
                          <p className="text-slate-900 dark:text-white font-medium pl-5">{mistake.correction}</p>
                        </div>

                        <div className="flex justify-end">
                          <button 
                            onClick={() => handleFix(mistake.id)}
                            className="btn-primary py-2 px-5 text-sm flex items-center gap-2 shadow-emerald-500/20 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400"
                          >
                            <Check className="w-4 h-4" /> Confirm & Correct
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center gap-4 opacity-70">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex flex-shrink-0 items-center justify-center">
                          <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Fixed</p>
                          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">"{mistake.correction}"</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MistakeDetection;
