import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Award, FileText, Target, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const scoreHistory = [
  { name: 'Jan', score: 65 },
  { name: 'Feb', score: 68 },
  { name: 'Mar', score: 75 },
  { name: 'Apr', score: 82 },
  { name: 'May', score: 88 },
  { name: 'Jun', score: 92 },
];

const matchData = [
  { name: 'Matched', value: 85 },
  { name: 'Missing', value: 15 },
];

const COLORS = ['#ef4444', '#222222']; // Red and dark gray

import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const userName = user?.email?.split('@')[0] || 'User';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome back, {userName}!</h1>
          <p className="text-slate-600 dark:text-slate-400">Here's how your resume is performing across the industry.</p>
        </div>
        <Link to="/ats-score" className="btn-primary flex items-center gap-2">
          <FileText className="w-5 h-5" />
          New Scan
        </Link>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full blur-2xl"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Global ATS Score</h3>
            <div className="p-2 bg-red-100 dark:bg-red-900/20 text-red-600 rounded-lg"><Award className="w-5 h-5" /></div>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-slate-900 dark:text-white">92</span>
            <span className="text-sm font-medium text-emerald-500 flex items-center mb-1"><TrendingUp className="w-4 h-4 mr-1" /> +4%</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Keyword Coverage</h3>
            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-lg"><Target className="w-5 h-5" /></div>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-slate-900 dark:text-white">85%</span>
            <span className="text-sm font-medium text-slate-500 mb-1">vs Top 10%</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Missing Skills</h3>
            <div className="p-2 bg-red-100 dark:bg-red-900/20 text-red-600 rounded-lg"><AlertTriangle className="w-5 h-5" /></div>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-bold text-slate-900 dark:text-white">3</span>
            <span className="text-sm font-medium text-slate-500 mb-1">Action needed</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6 rounded-2xl relative overflow-hidden border-red-500/30">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent pointer-events-none"></div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Resume Strength</h3>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 rounded-lg"><CheckCircle className="w-5 h-5" /></div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">Excellent</span>
            <div className="w-full bg-slate-200 dark:bg-[#222] rounded-full h-2 mt-1">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full w-[92%]"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        
        {/* Progress Over Time Chart */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Score Progression</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreHistory} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <Line type="monotone" dataKey="score" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#111' }} activeDot={{ r: 8 }} />
                <CartesianGrid stroke="#333" strokeDasharray="5 5" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{fill: '#666'}} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" tick={{fill: '#666'}} tickLine={false} axisLine={false} domain={[50, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px', color: '#fff' }} itemStyle={{ color: '#ef4444' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Keyword Match Donut */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center relative">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 self-start w-full">JD Keyword Match</h3>
          <p className="text-xs text-slate-500 self-start mb-4">Latest scan vs "Senior React Developer"</p>
          
          <div className="h-48 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={matchData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {matchData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none mt-2">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">85%</span>
            </div>
          </div>

          <Link to="/job-match" className="mt-4 text-red-500 hover:text-red-400 text-sm font-medium flex items-center gap-1 group">
            View Missing Keywords <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Action Items List */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-card p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">AI Recommendations</h3>
          <button className="text-sm font-medium text-slate-500 hover:text-red-500 transition-colors">View All</button>
        </div>
        
        <div className="space-y-4">
          {[
            { title: "Weak Action Verbs Detected", desc: "Found 3 instances of passive verbs (e.g., 'helped', 'worked'). Click to auto-rewrite.", type: "Warning" },
            { title: "Missing Core Skill: System Design", desc: "This skill appears in 80% of Senior Developer roles. Consider adding related projects.", type: "Critical" },
            { title: "Quantify Achievements", desc: "Your experience at TechCorp lacks numerical metrics. Try adding percentage improvements.", type: "Tip" },
          ].map((item, i) => (
            <div key={i} className="flex items-start justify-between p-4 rounded-xl bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#222] hover:border-red-500/30 transition-colors cursor-pointer group">
              <div className="flex gap-4 items-start">
                <div className={`p-2 rounded-lg mt-1 ${item.type === 'Critical' ? 'bg-red-500/10 text-red-500' : item.type === 'Warning' ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'}`}>
                  {item.type === 'Critical' ? <AlertTriangle className="w-4 h-4" /> : item.type === 'Warning' ? <Target className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-red-500 transition-colors">{item.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
              <button className="hidden sm:block text-xs font-medium text-red-500 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-colors">
                Fix Now
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
