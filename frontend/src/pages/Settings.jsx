import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Shield, CreditCard, User, Globe, Moon, Monitor } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'preferences', label: 'Preferences', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">Settings</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Manage your account preferences and subscription.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#111]'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 rounded-3xl"
          >
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Account Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">First Name</label>
                      <input type="text" defaultValue="Alex" className="w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-lg p-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Last Name</label>
                      <input type="text" defaultValue="Developer" className="w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-lg p-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                      <input type="email" defaultValue="alex.dev@example.com" className="w-full bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-lg p-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none" />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-[#333]">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Danger Zone</h3>
                  <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl">
                    <div>
                      <h4 className="font-semibold text-red-700 dark:text-red-400">Delete Account</h4>
                      <p className="text-sm text-red-600/70 dark:text-red-400/70">Permanently delete your account and all data.</p>
                    </div>
                    <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
                
                <div className="flex justify-end pt-4">
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">App Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-[#333] rounded-xl">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-slate-400" />
                        <div>
                          <h4 className="font-medium text-slate-900 dark:text-white">Language</h4>
                          <p className="text-sm text-slate-500">Select your preferred language.</p>
                        </div>
                      </div>
                      <select className="bg-slate-50 dark:bg-[#111] border border-slate-200 dark:border-[#333] rounded-lg p-2 outline-none">
                        <option>English (US)</option>
                        <option>Spanish</option>
                        <option>French</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Current Plan</h2>
                  <div className="p-6 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl text-white shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10">
                      <div className="flex justify-between items-center mb-2">
                        <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold tracking-wider uppercase">Pro Plan</span>
                        <span className="text-2xl font-black">$19<span className="text-base font-normal opacity-80">/mo</span></span>
                      </div>
                      <h3 className="text-lg font-medium mb-4">Unlimited AI Scans & Auto-Correction</h3>
                      <p className="text-white/80 text-sm mb-6">Your plan renews on Nov 12, 2024.</p>
                      <button className="bg-white text-red-600 font-bold py-2 px-6 rounded-lg hover:bg-slate-50 transition-colors">
                        Manage Subscription
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                 <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Notification Settings</h2>
                 <p className="text-slate-600 dark:text-slate-400">Choose what updates you want to receive.</p>
                 <div className="space-y-4">
                    {['Email Newsletter', 'Weekly Profile Stats', 'Product Updates', 'Promotional Offers'].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border border-slate-200 dark:border-[#333] rounded-xl">
                        <span className="font-medium text-slate-900 dark:text-white">{item}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-red-500"></div>
                        </label>
                      </div>
                    ))}
                 </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
