import React, { useState } from 'react';
import { Bell, Search, Mail } from 'lucide-react';

interface TopBarProps {
  role: 'admin' | 'client'; // الخاصية لتحديد نوع الحساب وعرض البيانات المناسبة
}

export const TopBar: React.FC<TopBarProps> = ({ role }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // تخصيص بيانات المستخدم بناءً على الدور (Role)
  const userData = {
    name: role === 'admin' ? 'Demo admin' : 'Demo client',
    username: role === 'admin' ? '@admin' : '@client',
    avatar: '/2.jpg', // يمكنك تغيير مسار الصورة لكل دور إذا أردت لاحقاً
  };

  return (
    <div className="flex bg-[#030303] w-full items-center rounded-tl-2xl rounded-bl-2xl  justify-between pr-10 px-6 py-3.5 mx-auto transition-all duration-300 
    ">

      {/* قسم البحث */}
      <div className="flex items-center gap-3 bg-[#121212] text-[#a9aaac] px-4 py-2 rounded-xl w-72 ml-2">
        <Search size={18} />
        <span className="text-sm">search</span>
        <span className="ml-auto text-xs border border-white/10 rounded px-1.5 py-0.5">
          Ctrl + K
        </span>
      </div>

      {/* القسم الأيمن: الإشعارات، البريد، والملف الشخصي */}
      <div className="flex items-center gap-4">

        {/* البريد */}
        <div className="relative w-10 h-10 bg-[#121212] rounded-full border border-white/10 flex items-center justify-center cursor-pointer hover:bg-[#150f24] hover:border-gray-600 transition-all group">
          <Mail className="w-4.5 h-4.5 text-gray-300 group-hover:text-white transition-colors" />
        </div>

        {/* الإشعارات */}
        <div className="relative w-10 h-10 bg-[#121212] rounded-full border border-white/10 flex items-center justify-center cursor-pointer hover:bg-[#150f24] hover:border-gray-600 transition-all group">
          <Bell className="w-4.5 h-4.5 text-gray-300 group-hover:text-white transition-colors" />
          {/* شارة الإشعارات */}
          <span className="absolute -top-1 -right-1 bg-[#a394f7] text-[#090514] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#090514]">
            2
          </span>
        </div>

        {/* قائمة الملف الشخصي */}
        <div
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className="relative flex items-center gap-3 cursor-pointer group select-none"
        >
          {/* الصورة الشخصية */}
          <div className="flex items-center gap-2 bg-(--bg-white-5) hover:bg-(--hover) px-3 py-1.5 rounded-xl">
            <img
              src={userData.avatar}
              alt="Avatar"
              className="w-11 h-11 rounded-full"
            />
          </div>

          {/* معلومات المستخدم الديناميكية */}
          <div className="flex flex-col">
            {role === 'client' ? (
              <>
                <span className="text-xs text-gray-400 font-medium tracking-wide">{userData.username}</span>
                <span className="text-sm font-semibold text-white tracking-wide mt-0.5 group-hover:text-[#a394f7] transition-colors">
                  {userData.name}
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-white tracking-wide mt-0.5 group-hover:text-[#a394f7] transition-colors">
                  {userData.name}
                </span>
                <span className="text-xs text-gray-400 font-medium tracking-wide">{userData.username}</span>
              </>
            )}
          </div>

          {/* القائمة المنسدلة المدمجة بالستايل الموحد */}
          {isProfileOpen && (
            <div className="absolute top-14 left-0 w-48 bg-[#030303] border border-[#18171a] rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <button className="w-full text-left px-4 py-3 text-xs text-gray-300 hover:bg-[#1b1429] hover:text-white transition-colors">
                My Profile
              </button>
              <button className="w-full text-left px-4 py-3 text-xs text-gray-300 hover:bg-[#1b1429] hover:text-white transition-colors">
                Billing
              </button>
              <div className="border-t border-[#1b1429]"></div>
              <button className="w-full text-left px-4 py-3 text-xs text-red-400 hover:bg-red-950/20 transition-colors">
                Logout
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default TopBar;