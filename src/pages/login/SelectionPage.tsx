import React from 'react';
import { useNavigate } from 'react-router-dom';

const SelectionPage: React.FC = () => {

  const navigate = useNavigate();
  
    const handleLogin = (role: 'admin' | 'client') => {
    localStorage.setItem('is_authenticated', 'true');
    localStorage.setItem('user_role', role);
    navigate(role === 'admin' ? '/dashboard/admin' : '/dashboard/client');
  };

  
  
  return (
    // الخلفية الأساسية داكنة جداً مع دعم للغة العربية (من اليمين لليسار)
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      
      {/* تأثير الإضاءة الخلفية (Glow) في منتصف الشاشة */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* حاوية المحتوى (Card) */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-white/2 border border-white/5 shadow-2xl backdrop-blur-md flex flex-col gap-8 text-center">
        
        {/* النصوص الترحيبية */}
        <div>
          <h1 className="text-3xl font-bold text-gray-100 mb-2">Welcome</h1>
          <p className="text-sm text-gray-400">Please select the account type to proceed to the system.</p>
        </div>

        {/* الأزرار */}
        <div className="flex flex-col gap-4">
          
          {/* زر تسجيل كأدمن */}
          <button 
            onClick={() => handleLogin('admin')}
            className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#111111] border border-gray-800 text-gray-200 font-medium transition-all duration-300 hover:bg-gray-900 hover:border-blue-500/50 hover:text-white"
          >
            {/* تأثير إضاءة الزر عند التمرير */}
            <span className="absolute inset-0 w-full h-full rounded-xl bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-300 blur-sm pointer-events-none"></span>
            
            {/* أيقونة الأدمن */}
            <svg className="w-5 h-5 text-blue-500 group-hover:text-blue-400 transition-colors z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="relative z-10">Register as an admin</span>
          </button>

          {/* زر تسجيل كعميل */}
          <button 
              onClick={() => handleLogin('client')}
            className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#111111] border border-gray-800 text-gray-200 font-medium transition-all duration-300 hover:bg-gray-900 hover:border-emerald-500/50 hover:text-white"
          >
            {/* تأثير إضاءة الزر عند التمرير */}
            <span className="absolute inset-0 w-full h-full rounded-xl bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-colors duration-300 blur-sm pointer-events-none"></span>
            
            {/* أيقونة العميل */}
            <svg className="w-5 h-5 text-emerald-500 group-hover:text-emerald-400 transition-colors z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="relative z-10">Register as a customer</span>
          </button>

        </div>
      </div>
    </div>
  );
};

export default SelectionPage;