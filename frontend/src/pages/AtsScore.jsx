import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle, AlertTriangle, ChevronDown, BarChart3, Target, Briefcase, FileSearch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { api } from '../services/api';

const AtsScore = () => {
  const [file, setFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Software Engineer');
  const [isDragActive, setIsDragActive] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startScan = async () => {
    if (!file) return;
    setIsScanning(true);
    
    try {
      const data = await api.analyzeResume(file, selectedRole);
      setAnalysisResult(data);
      setScanned(true);
    } catch (error) {
      console.error("API error", error);
    } finally {
      setIsScanning(false);
    }
  };

  const getScoreForRole = (role) => {
    switch(role) {
      case 'Software Engineer': return 92;
      case 'Full Stack Developer': return 88;
      case 'Data Scientist': return 74;
      case 'Cloud Engineer': return 85;
      case 'AI Engineer': return 79;
      case 'ML Engineer': return 76;
      case 'Product Manager': return 81;
      case 'UI/UX Designer': return 65;
      default: return 80;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {!scanned ? (
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Upload your Resume for <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Deep Analysis</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10">
            Our AI will parse your resume exactly like a Fortune 500 ATS system. Find out if you're getting auto-rejected before you even apply.
          </p>

          {/* Upload Zone */}
          <motion.div 
            className={`relative border-2 border-dashed rounded-3xl p-12 transition-all ${isDragActive ? 'border-red-500 bg-red-500/10 scale-[1.02]' : file ? 'border-red-500 bg-red-500/5' : 'border-slate-300 dark:border-[#333] hover:border-red-400 dark:hover:border-red-500/50 hover:bg-slate-50 dark:hover:bg-[#111]'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              accept=".pdf,.doc,.docx"
              onChange={handleUpload}
            />
            
            <div className="flex flex-col items-center justify-center pointer-events-none">
              {!file ? (
                <>
                  <div className="w-20 h-20 bg-slate-100 dark:bg-[#111] rounded-full flex items-center justify-center mb-6 shadow-inner">
                    <Upload className="w-10 h-10 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Drag & Drop your resume here</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Supported formats: PDF, DOCX (Max 5MB)</p>
                  <button className="mt-6 btn-secondary pointer-events-auto relative z-20">Browse Files</button>
                </>
              ) : (
                <>
                  <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6 border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                    <FileText className="w-10 h-10 text-red-600 dark:text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{file.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  
                  {isScanning ? (
                    <div className="mt-8 w-full max-w-xs">
                      <div className="h-2 w-full bg-slate-200 dark:bg-[#222] rounded-full overflow-hidden relative">
                        <motion.div 
                          className="absolute top-0 left-0 h-full bg-red-500"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 3, ease: "linear" }}
                        />
                      </div>
                      <p className="mt-3 text-sm text-red-500 font-medium animate-pulse">Running Deep ATS Scan...</p>
                    </div>
                  ) : (
                    <button onClick={startScan} className="mt-8 btn-primary pointer-events-auto relative z-20 text-lg px-8 py-3">
                      Start AI Scan
                    </button>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      ) : (
        /* Results View */
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 dark:border-[#222] pb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Resume Analysis Complete</h1>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <FileText className="w-4 h-4" />
                <span>{file?.name || 'Resume_vFinal.pdf'}</span>
                <span className="text-slate-300 dark:text-[#333]">|</span>
                <span className="text-emerald-500 text-sm font-medium flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Parsed successfully</span>
              </div>
            </div>
            
            {/* Role Specific Toggle */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 font-medium">Target Role:</span>
              <div className="relative group">
                <select 
                  className="appearance-none bg-white dark:bg-[#111] border border-slate-200 dark:border-[#333] text-slate-900 dark:text-white font-medium py-2 pl-4 pr-10 rounded-lg outline-none focus:border-red-500 transition-colors"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                >
                  <option>Software Engineer</option>
                  <option>Full Stack Developer</option>
                  <option>Data Scientist</option>
                  <option>Cloud Engineer</option>
                  <option>AI Engineer</option>
                  <option>ML Engineer</option>
                  <option>Product Manager</option>
                  <option>UI/UX Designer</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Score Card */}
            <div className="lg:col-span-1 glass-card p-8 rounded-3xl relative overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-[#111] dark:to-black border-t-4 border-red-500">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-500/20 blur-3xl rounded-full"></div>
              
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-8 text-center">Overall ATS Match</h2>
              
              <div className="flex justify-center mb-8">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-slate-200 dark:text-[#222]" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <motion.path 
                      key={selectedRole}
                      className={analysisResult?.score >= 80 ? "text-emerald-500" : analysisResult?.score >= 70 ? "text-amber-500" : "text-red-500"}
                      strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" 
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      initial={{ strokeDasharray: "0, 100" }}
                      animate={{ strokeDasharray: `${analysisResult?.score || 0}, 100` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">{analysisResult?.score || 0}</span>
                    <span className="text-sm text-slate-500 font-medium">/ 100</span>
                  </div>
                </div>
              </div>

              <div className="text-center space-y-4">
                <p className="text-slate-600 dark:text-slate-400">
                  {analysisResult?.score >= 80 ? 
                    "Excellent! Your resume is highly optimized for this role and will easily pass most ATS systems." : 
                    "Your score is low for this specific role. You are missing key industry keywords."}
                </p>
                <Link to="/job-match" className="btn-primary w-full block mt-4">Improve Score</Link>
              </div>
            </div>

            {/* Detailed Metrics */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analysis Breakdown</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Keyword Optimization', score: getScoreForRole(selectedRole) - 5, icon: Target, desc: 'Relevance to target role' },
                  { name: 'Formatting & Structure', score: 95, icon: FileSearch, desc: 'Machine readability' },
                  { name: 'Impact & Achievements', score: 72, icon: BarChart3, desc: 'Quantifiable results' },
                  { name: 'Skills Relevance', score: getScoreForRole(selectedRole), icon: Briefcase, desc: 'Hard & soft skills match' }
                ].map((metric, i) => (
                  <div key={i} className="glass-card p-5 rounded-2xl flex items-start gap-4 hover:border-red-500/30 transition-colors">
                    <div className={`p-3 rounded-xl ${metric.score >= 80 ? 'bg-emerald-500/10 text-emerald-500' : metric.score >= 70 ? 'bg-amber-500/10 text-amber-500' : 'bg-red-500/10 text-red-500'}`}>
                      <metric.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-slate-900 dark:text-white">{metric.name}</h4>
                        <span className={`font-bold ${metric.score >= 80 ? 'text-emerald-500' : metric.score >= 70 ? 'text-amber-500' : 'text-red-500'}`}>{metric.score}/100</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{metric.desc}</p>
                      <div className="h-1.5 w-full bg-slate-200 dark:bg-[#222] rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full ${metric.score >= 80 ? 'bg-emerald-500' : metric.score >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.score}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Critical Issues */}
              {analysisResult?.critical_issues && analysisResult.critical_issues.length > 0 && (
              <div className="mt-8 border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold text-red-700 dark:text-red-400 mb-4">
                  <AlertTriangle className="w-5 h-5" /> Critical Issues Detected
                </h3>
                <ul className="space-y-3">
                  {analysisResult.critical_issues.map((issue, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm">{issue}</p>
                  </li>
                  ))}
                </ul>
              </div>
              )}

            </div>
          </div>
        </motion.div>
      )}

    </div>
  );
};

export default AtsScore;
