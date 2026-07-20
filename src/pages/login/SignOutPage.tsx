"use client";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, LogOut } from "lucide-react";

export default function SignOutPage() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState<number>(5);

  useEffect(() => {
    // 1. مسح بيانات التحقق من الهوية والأدوار من المتصفح فوراً عند تحميل الصفحة
    localStorage.removeItem("is_authenticated");
    localStorage.removeItem("user_role");

    // 2. مؤقت تنازلي لتوجيه المستخدم تلقائياً إلى الصفحة الرئيسية بعد 5 ثوانٍ
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="relative min-h-screen w-full bg-[#030303] text-white flex flex-col items-center justify-between py-8 px-4 overflow-hidden font-sans select-none">
      
      {/* تأثيرات الإضاءة الخلفية النيون المتوهجة (Ambient Glow Background) */}
      <div className="absolute top-[10%] right-[15%] w-112.5 h-112.5 bg-red-600/10 rounded-full blur-[130px] animate-pulse duration-4000 pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[10%] w-87.5 h-87.5 bg-zinc-600/15 rounded-full blur-[120px] pointer-events-none z-0" />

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

      {/* كرت تسجيل الخروج المركزي */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-120 bg-[#0c0c0e]/80 border border-white/4 rounded-[28px] p-8 md:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden text-center"
      >
        {/* تأثير تدرج الإضاءة داخل الكرت نفسه في الزاوية العلوية اليمنى */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* أيقونة تسجيل الخروج المبتكرة */}
        <div className="relative z-10 mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
            <LogOut size={32} />
          </div>
        </div>

        {/* العنوان والوصف */}
        <h1 className="relative z-10 text-3xl md:text-[34px] font-bold text-white tracking-tight mb-3">
          Signed Out
        </h1>
        <p className="text-zinc-400 text-sm mb-8 max-w-sm mx-auto">
          You have been safely signed out of your account. Thank you for using Huly!
        </p>

        {/* عداد التوجيه التلقائي */}
        <div className="relative z-10 space-y-6">
          <div className="text-xs text-zinc-500 tracking-wider uppercase">
            Redirecting to home in <span className="text-red-400 font-bold">{countdown}</span> seconds...
          </div>

          {/* زر العودة الفورية */}
          <motion.button
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="relative w-full h-12 rounded-full bg-zinc-200 hover:bg-white text-black font-extrabold text-xs tracking-widest uppercase transition-colors duration-200 flex items-center justify-center cursor-pointer shadow-lg overflow-hidden group"
          >
            <span className="relative z-10">Go to Homepage</span>
            
            {/* تأثير توهج أحمر/برتقالي خفيف متناسق مع الخروج */}
            <div className="absolute right-0 top-0 h-full w-24 bg-linear-to-l from-red-500/30 to-transparent blur-md pointer-events-none group-hover:from-red-500/50 transition-all duration-300" />
            <div className="absolute right-2 w-5 h-5 rounded-full bg-red-500 blur-md opacity-80 pointer-events-none" />
          </motion.button>
        </div>

        {/* خط الفصل (OR Divider) */}
        <div className="relative z-10 my-8 flex items-center justify-center">
          <div className="w-full h-px bg-linear-to-r from-transparent via-zinc-800 to-transparent" />
          <span className="absolute bg-[#0c0c0e] px-4 text-[10px] font-bold text-zinc-600 tracking-wider uppercase">
            Or
          </span>
        </div>

        {/* زر لتسهيل إعادة تسجيل الدخول مباشرة */}
        <div className="relative z-10">
          <Link
            to="/signin"
            className="inline-flex items-center justify-center w-full h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-white text-xs font-semibold tracking-wide transition-all duration-200"
          >
            Sign Back In
          </Link>
        </div>
      </motion.div>

      {/* فوتر بسيط في الأسفل */}
      <div className="relative z-10 text-center">
        <p className="text-sm text-zinc-600">
          Huly © {new Date().getFullYear()}
        </p>
      </div>

    </div>
  );
}