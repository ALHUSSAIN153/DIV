"use client";

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldUser, User } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState<string>("");
  const navigate = useNavigate();

    const handleLogin = (role: 'admin' | 'client') => {
    localStorage.setItem('is_authenticated', 'true');
    localStorage.setItem('user_role', role);
    navigate(role === 'admin' ? '/dashboard/admin' : '/dashboard/client');
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // بشكل افتراضي عند إدخال البيانات يدوياً نعتبره عميلاً
    handleLogin('client');
  };

  return (
    <div className="relative min-h-screen w-full bg-[#030303] text-white flex flex-col items-center justify-between py-8 px-4 overflow-hidden font-sans select-none">
      
      {/* تأثيرات الإضاءة الخلفية النيون المتوهجة (Ambient Glow Background) */}
      <div className="absolute top-[10%] right-[15%] w-112.5 h-112.5 bg-indigo-600/20 rounded-full blur-[130px] animate-pulse duration-4000 pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[10%] w-87.5 h-87.5 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* زر العودة إلى الرئيسية (Top Left Home Link) */}
      <div className="relative z-10 w-full max-w-7xl px-4 md:px-8 self-start">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors duration-200"
        >
          <ArrowLeft size={16} />
          <span>Home</span>
        </Link>
      </div>

      {/* كرت تسجيل الدخول المركزي */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-120 bg-[#0c0c0e]/80 border border-white/4 rounded-[28px] p-8 md:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden"
      >
        {/* تأثير تدرج الإضاءة داخل الكرت نفسه في الزاوية العلوية اليمنى */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />


        {/* عنوان تسجيل الدخول */}
        <h1 className="relative z-10 text-3xl md:text-[34px] font-bold text-white tracking-tight mb-8">
          Sign in to ASN
        </h1>

        <form onSubmit={handleCustomSubmit} className="relative z-10 space-y-6">
          {/* حقل البريد الإلكتروني */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-xs font-medium text-zinc-500 tracking-wide uppercase">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@work-email.com"
              className="w-full h-12 px-4 rounded-xl bg-black/40 border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all duration-200"
            />
          </div>

          {/* زر تسجيل الدخول مع التوهج البرتقالي الساحر في الزاوية */}
          <Link
            type="submit"
            to="/selection"
            className="relative w-full h-12 rounded-full hover:scale-[1.01] bg-zinc-200 hover:bg-white text-black font-extrabold text-xs tracking-widest uppercase transition-colors duration-300 flex items-center justify-center cursor-pointer shadow-lg overflow-hidden group"
          >
            <span className="relative z-10">Log In</span>
            
            {/* تأثير التوهج البرتقالي النابض في الجانب الأيمن للزر مثل الصورة تماماً */}
            <div className="absolute right-0 top-0 h-full w-24 bg-linear-to-l from-amber-500/40 to-transparent blur-md pointer-events-none group-hover:from-amber-500/60 transition-all duration-300" />
            <div className="absolute right-2 w-5 h-5 rounded-full bg-amber-500 blur-md opacity-80 pointer-events-none" />
          </Link>
        </form>

        <div className="mt-8 pt-6 ">
            <p className="text-xs text-center text-gray-400 mb-3">Simulation button for development and testing without a backend:</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleLogin('admin')}
                className="flex items-center justify-center gap-2.5 h-11 rounded-xl bg-black/30 hover:bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 text-zinc-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer"
              >
                <ShieldUser size={18}/>
              Log in as Admin
              </button>
              <button 
                onClick={() => handleLogin('client')}
                className="flex items-center justify-center gap-2.5 h-11 rounded-xl bg-black/30 hover:bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 text-zinc-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer"
              >
                <User size={18}/>
              Log in as a client
              </button>
            </div>
          </div>

        {/* خط الفصل (OR Divider) */}
        <div className="relative z-10 my-8 flex items-center justify-center">
          <div className="w-full h-px bg-linear-to-r from-transparent via-zinc-800 to-transparent" />
          <span className="absolute bg-[#0c0c0e] px-4 text-[10px] font-bold text-zinc-600 tracking-wider uppercase">
            Or
          </span>
        </div>

        {/* أزرار التواصل الاجتماعي الدائرية */}
        <div className="relative z-10 grid grid-cols-2 gap-4">
          {/* جوجل */}
          <button className="flex items-center justify-center gap-2.5 h-11 rounded-xl bg-black/30 hover:bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 text-zinc-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.111 4.114a5.875 5.875 0 0 1-5.885-5.877c0-3.246 2.634-5.877 5.885-5.877 1.455 0 2.784.53 3.813 1.411l3.076-3.075C18.995 3.327 15.82 2 12.24 2 6.58 2 2 6.583 2 12.24s4.58 10.24 10.24 10.24c5.795 0 10.254-4.074 10.254-10.24 0-.64-.08-1.25-.213-1.84L12.24 10.285z" />
            </svg>
            <span>Sign in with Google</span>
          </button>

          {/* جيت هاب */}
          <button className="flex items-center justify-center gap-2.5 h-11 rounded-xl bg-black/30 hover:bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 text-zinc-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            <span>Sign in with GitHub</span>
          </button>
        </div>
      </motion.div>

      {/* رابط التسجيل في الأسفل (Footer Link) */}
      <div className="relative z-10 text-center">
        <p className="text-sm text-zinc-500">
          Don't have an account?{" "}
          <Link to="/signup" className="text-white hover:underline font-semibold ml-1">
            Sign up
          </Link>
        </p>
      </div>

    </div>
  );
}