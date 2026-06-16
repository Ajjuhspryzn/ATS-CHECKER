import { Moon, Sun, Menu, X, BrainCircuit, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children, darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background ambient effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-500/20 dark:bg-red-600/10 rounded-full blur-[120px] pointer-events-none animate-blob" />
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-orange-500/20 dark:bg-orange-600/10 rounded-full blur-[100px] pointer-events-none animate-blob" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[35%] h-[35%] bg-rose-500/20 dark:bg-rose-600/10 rounded-full blur-[100px] pointer-events-none animate-blob" style={{ animationDelay: '4s' }} />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass-card rounded-none border-t-0 border-x-0 border-b border-slate-200 dark:border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-8 h-8 text-red-500" />
              <Link to="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-500">
                ResumeIQ AI
              </Link>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/dashboard" className="text-slate-600 hover:text-red-500 dark:text-slate-300 dark:hover:text-red-400 transition-colors font-medium">Dashboard</Link>
              <Link to="/ats-score" className="text-slate-600 hover:text-red-500 dark:text-slate-300 dark:hover:text-red-400 transition-colors font-medium">ATS Score</Link>
              <Link to="/job-match" className="text-slate-600 hover:text-red-500 dark:text-slate-300 dark:hover:text-red-400 transition-colors font-medium">JD Match</Link>
              <Link to="/auto-correct" className="text-slate-600 hover:text-red-500 dark:text-slate-300 dark:hover:text-red-400 transition-colors font-medium">Auto-Correct</Link>
              <Link to="/templates" className="text-slate-600 hover:text-red-500 dark:text-slate-300 dark:hover:text-red-400 transition-colors font-medium">Templates</Link>
              
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-[#222] transition-colors text-slate-600 dark:text-slate-300">
                  <span className="sr-only">Profile</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </Link>
                <Link to="/settings" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-[#222] transition-colors text-slate-600 dark:text-slate-300">
                  <span className="sr-only">Settings</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
                </Link>
                <button 
                  onClick={toggleDarkMode}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-[#222] transition-colors"
                >
                  {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
                </button>
                {user ? (
                  <button onClick={handleLogout} className="btn-secondary flex items-center gap-2">
                    <LogOut className="w-4 h-4" /> Log Out
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary">Log In</Link>
                    <Link to="/register" className="btn-primary">Get Started</Link>
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={toggleDarkMode} className="p-2 rounded-full">
                {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 dark:text-slate-300"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-card absolute top-16 left-0 w-full border-b border-slate-200 dark:border-[#222]">
            <div className="px-4 pt-2 pb-4 space-y-1">
              <Link to="/dashboard" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">Dashboard</Link>
              <Link to="/ats-score" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">ATS Score</Link>
              <Link to="/job-match" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">JD Match</Link>
              <Link to="/auto-correct" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">Auto-Correct</Link>
              <Link to="/templates" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">Templates</Link>
              <Link to="/profile" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">Profile</Link>
              <Link to="/settings" className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#222] rounded-md">Settings</Link>
              <div className="pt-4 flex flex-col gap-2">
                {user ? (
                  <button onClick={handleLogout} className="btn-secondary w-full text-center flex items-center justify-center gap-2">
                    <LogOut className="w-4 h-4" /> Log Out
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary w-full text-center">Log In</Link>
                    <Link to="/register" className="btn-primary w-full text-center">Get Started</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="glass-card rounded-none border-b-0 border-x-0 border-t border-slate-200 dark:border-[#222] py-12 relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit className="w-6 h-6 text-red-500" />
              <span className="text-lg font-bold">ResumeIQ AI</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              The premium AI-powered platform to analyze, optimize, and perfect your resume for ATS systems.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-200">Product</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/ats-score" className="hover:text-red-500 transition-colors">ATS Analyzer</Link></li>
              <li><Link to="/enhance" className="hover:text-red-500 transition-colors">AI Enhancer</Link></li>
              <li><Link to="/templates" className="hover:text-red-500 transition-colors">Resume Templates</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-200">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/blog" className="hover:text-red-500 transition-colors">Blog</Link></li>
              <li><Link to="/interview-prep" className="hover:text-red-500 transition-colors">Interview Prep</Link></li>
              <li><Link to="/career" className="hover:text-red-500 transition-colors">Career Advice</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-200">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/about" className="hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link to="/privacy" className="hover:text-red-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-red-500 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 dark:border-[#222] text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} ResumeIQ AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
