"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Settings, 
  Shield, 
  Save, 
  Mail, 
  Lock, 
  Check, 
  DollarSign,
  Computer,    // تم إضافة الاستيراد هنا
  Link, // تم إضافة الاستيراد هنا   // تم إضافة الاستيراد هنا
} from "lucide-react";

// تعريف أنواع التبويبات المتوفرة
type TabType = "profile" | "system" | "security";

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // 1. بيانات الملف الشخصي (Mock Data)
  const [profileData, setProfileData] = useState({
    name: "Ahmad Developer",
    title: "Full-Stack Engineer & SaaS Maker",
    bio: "Building modern web applications with React, Tailwind, and Django.",
    email: "ahmad@example.com",
    github: "github.com/ahmad",
    linkedin: "linkedin.com/in/ahmad",
  });

  // 2. بيانات النظام والخدمات
  const [systemData, setSystemData] = useState({
    hourlyRate: 75,
    isAvailableForHire: true,
    maintenanceMode: false,
    enableNotifications: true,
  });

  // 3. بيانات الأمان (محاكاة تغيير كلمة المرور)
  const [securityData, setSecurityData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // معالجة تحديث حقول المدخلات
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  // تصحيح نوع الـ value من never إلى number | boolean ليقبل التغييرات بلا مشاكل TypeScript
  const handleSystemChange = (name: string, value: number | boolean) => {
    setSystemData({ ...systemData, [name]: value });
  };

  const handleSecurityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSecurityData({ ...securityData, [e.target.name]: e.target.value });
  };

  // محاكاة عملية حفظ الإعدادات بنجاح
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    // محاكاة تأخير الشبكة أثناء الاتصال بالخلفية
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      
      // إخفاء إشعار النجاح بعد 3 ثوانٍ
      setTimeout(() => setSaveSuccess(false), 3000);

      // تصفير حقول كلمة المرور إذا كان التبويب الحالي هو الأمان
      if (activeTab === "security") {
        setSecurityData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          System Settings
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Configure your personal profile, services parameters, and security credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* العمود الأيسر: قائمة التبويبات (Navigation Tabs) */}
        <div className="lg:col-span-1 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 border-b lg:border-b-0 border-zinc-950">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer w-full justify-start ${
              activeTab === "profile" 
                ? "bg-white text-black font-extrabold shadow-[0_4px_20px_rgba(255,255,255,0.08)]" 
                : "bg-transparent text-zinc-500 hover:text-zinc-300 hover:bg-white/2"
            }`}
          >
            <User size={16} />
            Profile Details
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("system")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer w-full justify-start ${
              activeTab === "system" 
                ? "bg-white text-black font-extrabold shadow-[0_4px_20px_rgba(255,255,255,0.08)]" 
                : "bg-transparent text-zinc-500 hover:text-zinc-300 hover:bg-white/2"
            }`}
          >
            <Settings size={16} />
            System & Rates
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer w-full justify-start ${
              activeTab === "security" 
                ? "bg-white text-black font-extrabold shadow-[0_4px_20px_rgba(255,255,255,0.08)]" 
                : "bg-transparent text-zinc-500 hover:text-zinc-300 hover:bg-white/2"
            }`}
          >
            <Shield size={16} />
            Security & Access
          </button>

        
        </div>

        {/* العمود الأيمن: محتوى الإعدادات التفاعلي */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSave} className="space-y-6">
            
            <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl">
              <AnimatePresence mode="wait">
                
                {/* 1. تبويب الملف الشخصي */}
                {activeTab === "profile" && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Profile Details</h3>
                      <p className="text-zinc-500 text-xs">This information will be displayed publicly on your portfolio website.</p>
                    </div>

                    <hr className="border-zinc-900" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={profileData.name}
                          onChange={handleProfileChange}
                          className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Job Title</label>
                        <input
                          type="text"
                          name="title"
                          value={profileData.title}
                          onChange={handleProfileChange}
                          className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Short Biography</label>
                        <textarea
                          name="bio"
                          rows={3}
                          value={profileData.bio}
                          onChange={handleProfileChange}
                          className="w-full p-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                        />
                      </div>

                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Public Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="email"
                            name="email"
                            value={profileData.email}
                            onChange={handleProfileChange}
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">GitHub Username</label>
                        <div className="relative">
                          <Computer className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="text"
                            name="github"
                            value={profileData.github}
                            onChange={handleProfileChange}
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">LinkedIn Handle</label>
                        <div className="relative">
                          <Link className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="text"
                            name="linkedin"
                            value={profileData.linkedin}
                            onChange={handleProfileChange}
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. تبويب إعدادات النظام والخدمات */}
                {activeTab === "system" && (
                  <motion.div
                    key="system"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">System & Rates</h3>
                      <p className="text-zinc-500 text-xs">Define your service availability and parameters for client invoicing.</p>
                    </div>

                    <hr className="border-zinc-900" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* السعر بالساعة للخدمة */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Default Hourly Rate ($)</label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="number"
                            value={systemData.hourlyRate}
                            onChange={(e) => handleSystemChange("hourlyRate", Number(e.target.value))}
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>

                      {/* حالة التوظيف واستقبال المشاريع */}
                      <div className="space-y-1.5 flex flex-col justify-end pb-1">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide mb-2">Availability Status</label>
                        <label className="relative inline-flex items-center cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={systemData.isAvailableForHire}
                            onChange={(e) => handleSystemChange("isAvailableForHire", e.target.checked)}
                            className="sr-only peer" 
                          />
                          <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-zinc-400 peer-checked:after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
                          <span className="ml-3 text-xs font-semibold text-zinc-400 peer-checked:text-white">
                            {systemData.isAvailableForHire ? "Available for new projects" : "Fully booked / Closed"}
                          </span>
                        </label>
                      </div>

                      <hr className="border-zinc-900 md:col-span-2" />

                      {/* وضع الصيانة للموقع */}
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-start justify-between p-4 bg-zinc-950/50 border border-zinc-900 rounded-xl">
                          <div className="space-y-1">
                            <span className="text-sm font-bold text-white flex items-center gap-1.5">
                              Maintenance Mode
                            </span>
                            <p className="text-[11px] text-zinc-500">
                              Direct visitors to a static "under construction" page while you tweak settings.
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={systemData.maintenanceMode}
                              onChange={(e) => handleSystemChange("maintenanceMode", e.target.checked)}
                              className="sr-only peer" 
                            />
                            <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-zinc-400 peer-checked:after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600" />
                          </label>
                        </div>

                        {/* تفعيل الإشعارات */}
                        <div className="flex items-start justify-between p-4 bg-zinc-950/50 border border-zinc-900 rounded-xl">
                          <div className="space-y-1">
                            <span className="text-sm font-bold text-white flex items-center gap-1.5">
                              System Notifications
                            </span>
                            <p className="text-[11px] text-zinc-500">
                              Receive immediate dashboard notifications when clients pay invoices or submit messages.
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={systemData.enableNotifications}
                              onChange={(e) => handleSystemChange("enableNotifications", e.target.checked)}
                              className="sr-only peer" 
                            />
                            <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-zinc-400 peer-checked:after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
                          </label>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* 3. تبويب الأمان والوصول */}
                {activeTab === "security" && (
                  <motion.div
                    key="security"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Security & Access</h3>
                      <p className="text-zinc-500 text-xs">Manage administrative login credentials and protect your systems.</p>
                    </div>

                    <hr className="border-zinc-900" />

                    <div className="space-y-5 max-w-md">
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Current Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="password"
                            name="currentPassword"
                            value={securityData.currentPassword}
                            onChange={handleSecurityChange}
                            placeholder="••••••••"
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="password"
                            name="newPassword"
                            value={securityData.newPassword}
                            onChange={handleSecurityChange}
                            placeholder="At least 8 characters"
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Confirm New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                          <input
                            type="password"
                            name="confirmPassword"
                            value={securityData.confirmPassword}
                            onChange={handleSecurityChange}
                            placeholder="At least 8 characters"
                            className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                          />
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                

              </AnimatePresence>
            </div>

            {/* الجزء السفلي: حفظ الإعدادات وإشعارات التأكيد */}
            <div className="flex items-center justify-between mt-6">
              
              {/* إشعار حفظ بنجاح ذكي */}
              <AnimatePresence>
                {saveSuccess && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex items-center gap-2 text-emerald-400 text-xs font-bold"
                  >
                    <Check size={14} className="p-0.5 rounded-full bg-emerald-500/20" />
                    Settings saved successfully!
                  </motion.div>
                )}
              </AnimatePresence>

              {/* زر الحفظ الرئيسي */}
              <button
                type="submit"
                disabled={isSaving}
                className="ml-auto flex items-center gap-2 px-5 h-11 rounded-xl bg-white hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500 text-black text-xs font-extrabold tracking-wide transition-all duration-200 cursor-pointer shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
              >
                {isSaving ? (
                  <span className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                ) : (
                  <Save size={14} />
                )}
                {isSaving ? "Saving..." : "Save Changes"}
              </button>

            </div>

          </form>
        </div>

      </div>

    </div>
  );
}