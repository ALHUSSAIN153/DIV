"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Building, 
  Bell, 
  Shield, 
  Save, 
  CheckCircle, 
  Mail, 
  Phone, 
  Globe 
} from "lucide-react";

export default function ClientSettings() {
  // حالة حفظ الإعدادات لتوفير تجربة تفاعلية
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "security">("profile");

  // بيانات الملف الشخصي والشركة للعميل
  const [fullName, setFullName] = useState("John Doe");
  const [email, setEmail] = useState("john.doe@enterprise.com");
  const [phone, setPhone] = useState("+1 (555) 019-2834");
  const [companyName, setCompanyName] = useState("Enterprise Solutions LLC");
  const [website, setWebsite] = useState("https://enterprise.com");
  const [taxId, setTaxId] = useState("US-99882711-B");

  // تفضيلات الإشعارات
  const [notifyProjectMilestones, setNotifyProjectMilestones] = useState(true);
  const [notifyInvoices, setNotifyInvoices] = useState(true);
  const [notifySupportTickets, setNotifySupportTickets] = useState(false);

  // معالجة حفظ الإعدادات ومحاكاة الاستجابة
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Portal Settings
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Manage your personal profile, company billing details, and notification preferences.
          </p>
        </div>

        {/* مؤشر الحفظ الناجح */}
        {isSaved && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-2 rounded-xl"
          >
            <CheckCircle size={14} />
            <span>Changes saved successfully!</span>
          </motion.div>
        )}
      </div>

      {/* التبويبات الداخلية للإعدادات (Settings Sub-tabs) */}
      <div className="flex border-b border-zinc-900 mb-8 gap-6">
        {[
          { id: "profile", label: "Profile & Company", icon: User },
          { id: "notifications", label: "Notifications", icon: Bell },
          { id: "security", label: "Security", icon: Shield }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as never)}
              className={`flex items-center gap-2 pb-4 text-xs font-bold transition-all relative cursor-pointer ${
                activeTab === tab.id ? "text-white" : "text-zinc-500 hover:text-white"
              }`}
            >
              <Icon size={14} />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeSettingsTab" 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" 
                />
              )}
            </button>
          );
        })}
      </div>

      {/* محتوى الإعدادات بناءً على التبويب النشط */}
      <div className="max-w-4xl">
        <form onSubmit={handleSaveSettings} className="space-y-6">
          
          {/* 1. تبويب الملف الشخصي والشركة */}
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* قسم البيانات الشخصية */}
              <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                  <User size={16} className="text-zinc-400" />
                  Personal Information
                </h3>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Email Address</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 pl-10 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Phone Number</label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-10 pl-10 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* قسم بيانات الشركة والفوترة */}
              <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                  <Building size={16} className="text-zinc-400" />
                  Company Details
                </h3>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Registered Company Name</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Company Website</label>
                  <div className="relative">
                    <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full h-10 pl-10 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Tax Identification / VAT No.</label>
                  <input
                    type="text"
                    value={taxId}
                    onChange={(e) => setTaxId(e.target.value)}
                    className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 2. تبويب الإشعارات */}
          {activeTab === "notifications" && (
            <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-1">
                  <Bell size={16} className="text-zinc-400" />
                  Email Preference Center
                </h3>
                <p className="text-[10px] text-zinc-500">Choose when and how you want to be notified about your portal activity.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-900/60">
                {/* خيار إشعارات معالم المشروع */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/30 border border-zinc-900">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white block">Project Milestones & Status Updates</span>
                    <span className="text-[10px] text-zinc-600">Receive alert when a milestone phase gets completed or modified.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyProjectMilestones}
                    onChange={(e) => setNotifyProjectMilestones(e.target.checked)}
                    className="w-4 h-4 rounded bg-zinc-900 border-zinc-800 text-indigo-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                </div>

                {/* خيار إشعارات الفواتير */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/30 border border-zinc-900">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white block">Invoicing & Billing Statements</span>
                    <span className="text-[10px] text-zinc-600">Get notified about new issued invoices and payment receipts.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyInvoices}
                    onChange={(e) => setNotifyInvoices(e.target.checked)}
                    className="w-4 h-4 rounded bg-zinc-900 border-zinc-800 text-indigo-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                </div>

                {/* خيار إشعارات تذاكر الدعم */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/30 border border-zinc-900">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white block">Support Ticket Activity</span>
                    <span className="text-[10px] text-zinc-600">Receive replies or state changes related to your active support requests.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifySupportTickets}
                    onChange={(e) => setNotifySupportTickets(e.target.checked)}
                    className="w-4 h-4 rounded bg-zinc-900 border-zinc-800 text-indigo-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. تبويب الأمان وكلمة المرور */}
          {activeTab === "security" && (
            <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-1">
                  <Shield size={16} className="text-zinc-400" />
                  Credentials & Security Security
                </h3>
                <p className="text-[10px] text-zinc-500">Update your access key and verify security levels of your account.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-900/60 max-w-md">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Current Password</label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">New Password</label>
                  <input
                    type="password"
                    placeholder="Minimum 8 characters"
                    className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="Re-type new password"
                    className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* أزرار الإجراءات السفلية */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-zinc-900">
            <button
              type="button"
              onClick={() => alert("Discarded changes!")}
              className="px-4 py-2 rounded-xl text-zinc-500 hover:text-white text-xs font-bold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-extrabold tracking-wide transition-all cursor-pointer flex items-center gap-2 shadow-lg"
            >
              <Save size={14} />
              Save Changes
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}