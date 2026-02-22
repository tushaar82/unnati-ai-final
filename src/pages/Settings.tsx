import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  School,
  Bell,
  Shield,
  Database,
  Save,
  CheckCircle2,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-4 lg:p-6 space-y-6 page-container"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-600 mt-1">
          Configure school information, notifications, and system preferences
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white border border-slate-200 p-1">
          <TabsTrigger
            value="general"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400"
          >
            <School className="w-4 h-4 mr-2" />
            General
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400"
          >
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400"
          >
            <Shield className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger
            value="backup"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400"
          >
            <Database className="w-4 h-4 mr-2" />
            Backup
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="mt-6">
          <motion.div variants={itemVariants} className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">School Information</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">School Name</label>
                <input
                  type="text"
                  defaultValue="Delhi Public School, Sector 12"
                  className="w-full h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">UDISE Code</label>
                <input
                  type="text"
                  defaultValue="09060100101"
                  className="w-full h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Affiliation Board</label>
                <select className="w-full h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500">
                  <option>CBSE</option>
                  <option>ICSE</option>
                  <option>State Board</option>
                  <option>IB</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">School Type</label>
                <select className="w-full h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500">
                  <option>Private</option>
                  <option>Government</option>
                  <option>Aided</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm text-slate-400 mb-2">Address</label>
                <textarea
                  defaultValue="Sector 12, R.K. Puram, New Delhi - 110022"
                  rows={3}
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Contact Phone</label>
                <input
                  type="tel"
                  defaultValue="+91-11-26182222"
                  className="w-full h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Contact Email</label>
                <input
                  type="email"
                  defaultValue="contact@dpsrkp.edu.in"
                  className="w-full h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </motion.div>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-6">
          <motion.div variants={itemVariants} className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { id: 'apaar', label: 'APAAR ID Updates', description: 'Get notified when APAAR IDs are entered or validated' },
                { id: 'compliance', label: 'Compliance Deadlines', description: 'Receive alerts for upcoming government submission deadlines' },
                { id: 'credits', label: 'Credit Updates', description: 'Notifications when student credits are updated' },
                { id: 'students', label: 'Student Changes', description: 'Alerts for new student admissions or transfers' },
                { id: 'reports', label: 'Report Generation', description: 'Get notified when reports are ready for download' },
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="mt-6">
          <motion.div variants={itemVariants} className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Security Settings</h3>
            <div className="space-y-6">
              <div className="p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Two-Factor Authentication</p>
                    <p className="text-xs text-slate-400">Add an extra layer of security to your account</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors">
                    Enable
                  </button>
                </div>
              </div>
              <div className="p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Password Policy</p>
                    <p className="text-xs text-slate-400">Minimum 8 characters with uppercase, lowercase, and numbers</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-full">Active</span>
                </div>
              </div>
              <div className="p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Session Timeout</p>
                    <p className="text-xs text-slate-400">Automatically log out after 30 minutes of inactivity</p>
                  </div>
                  <select className="h-9 px-3 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-900 focus:outline-none">
                    <option>15 minutes</option>
                    <option selected>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        {/* Backup */}
        <TabsContent value="backup" className="mt-6">
          <motion.div variants={itemVariants} className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Data Backup & Export</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Automatic Backups</p>
                    <p className="text-xs text-slate-400">Daily backups at 2:00 AM</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
              <div className="p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Last Backup</p>
                    <p className="text-xs text-slate-400">February 22, 2026 at 2:00 AM</p>
                  </div>
                  <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors">
                    Backup Now
                  </button>
                </div>
              </div>
              <div className="p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Export All Data</p>
                    <p className="text-xs text-slate-400">Download complete database export</p>
                  </div>
                  <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors">
                    Export
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <motion.div variants={itemVariants} className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        >
          {showSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Saved Successfully
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Changes
            </>
          )}
        </button>
      </motion.div>
    </motion.div>
  );
};
