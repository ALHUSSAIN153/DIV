import React from 'react';
import {
  LayoutGrid,
  CheckSquare,
  BarChart3,
  Settings,
  LogOut,
  X,
  Headset,
  CircleCheckBig,
  Wallet,
  Users,
  FolderCheck,
  FolderCog,
  ScrollText,
} from 'lucide-react';

// تعريف نوع عناصر القائمة
interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  category: 'MENU' | 'GENERAL';
  roles: ('admin' | 'client')[]; // تحديد الأدوار المسموح لها برؤية العنصر
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  role: 'admin' | 'client'; // الخاصية الجديدة لتحديد نوع الحساب
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role }) => {

  const menuItems: MenuItem[] = [
    // --- عناصر العميل فقط ---
    { id: 'dashboard', label: 'Overview', icon: <LayoutGrid className="w-5 h-5" />, category: 'MENU', roles: ['client'] },
    { id: 'tasks', label: 'Projects', icon: <CheckSquare className="w-5 h-5" />, badge: '2', category: 'MENU', roles: ['client'] },
    { id: 'analytics', label: 'Invoices', icon: <BarChart3 className="w-5 h-5" />, category: 'MENU', roles: ['client'] },
    { id: 'help', label: 'Technical Support', icon: <Headset className="w-5 h-5" />, category: 'GENERAL', roles: ['client'] },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, category: 'GENERAL', roles: ['client'] },

    // --- عناصر المسؤول (Admin) فقط ---
    { id: 'admin-dash', label: 'Overview', icon: <LayoutGrid className="w-5 h-5" />, category: 'MENU', roles: ['admin'] },
    { id: 'admin-clients', label: 'Clients', icon: <Users className="w-5 h-5" />, category: 'MENU', roles: ['admin'] },
    { id: 'admin-projects', label: 'Projects', icon: <FolderCheck className="w-5 h-5" />, badge: '7+', category: 'MENU', roles: ['admin'] },
    { id: 'admin-kanban', label: 'Tasks', icon: <CircleCheckBig className="w-5 h-5" />, category: 'MENU', roles: ['admin'] },
    { id: 'admin-invoices', label: 'Invoices', icon: <Wallet className="w-5 h-5" />, category: 'MENU', roles: ['admin'] },
    { id: 'admin-help', label: 'Technical Support', icon: <Headset className="w-5 h-5" />, badge: '3+', category: 'MENU', roles: ['admin'] },
    { id: 'admin-portfolio', label: 'Portfolio', icon: <FolderCog className="w-5 h-5" />, category: 'GENERAL', roles: ['admin'] },
    { id: 'admin-records', label: 'Records', icon: <ScrollText className="w-5 h-5" />, category: 'GENERAL', roles: ['admin'] },
    { id: 'admin-settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, category: 'GENERAL', roles: ['admin'] },
  ];

  function renderList(category: 'MENU' | 'GENERAL') {
    return menuItems
      // فلترة العناصر بناءً على الفئة والدور الممرر (role)
      .filter((item) => item.category === category && item.roles.includes(role))
      .map((item) => {
        const isActive = activeTab === item.id;
        const isLogout = item.id === 'logout';

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative group w-full ${isActive
              ? "text-zinc-100 bg-linear-to-l from-[#161025] to-transparent border-l-2 border-[#311aff]"
              : isLogout
                ? "text-zinc-500 hover:text-red-400 hover:bg-red-500/5"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-950/40"
              }`}
          >
            <div className="flex items-center gap-3 z-10">
              {/* تأثير توهج ناعم خلف الأيقونة النشطة */}
              {isActive && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#1a7dff]/15 rounded-full blur-md -z-10 animate-pulse" />
              )}

              {/* الأيقونة الملونة */}
              <span
                className={`transition-colors duration-200 ${isActive
                  ? "text-[#1a7dff]"
                  : isLogout
                    ? "text-zinc-500 group-hover:text-red-400"
                    : "text-zinc-500 group-hover:text-zinc-400"
                  }`}
              >
                {item.icon}
              </span>

              {/* اسم الصفحة */}
              <span className="tracking-wide text-[15px] font-sans font-medium">
                {item.label}
              </span>
            </div>

            {/* إظهار الـ Badge (مثل +12) إذا وُجدت */}
            {item.badge && (
              <span className={`px-2 py-0.5 text-xs rounded-md font-mono ${isActive ? "bg-[#311aff] text-white" : "bg-zinc-800 text-zinc-400 group-hover:text-zinc-200"
                }`}>
                {item.badge}
              </span>
            )}
          </button>
        );
      });
  }

  return (
    <aside className="w-64 h-full bg-[#030303] rounded-tr-2xl rounded-br-2xl flex flex-col justify-between px-3 py-8 select-none min-h-screen">

      {/* 1. شعار التطبيق (Header / Logo) */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2 px-1 mb-8">
          <div className="w-15 h-15 rounded-full  flex items-center justify-center p-1">
            {role === 'admin' ? <img src="/2.png" alt="" className="object-cover" /> : <img src="/3.png" alt="" className="object-cover rounded-full" />}
          </div>
          <span className="text-xl font-bold text-zinc-100 tracking-tight">
            {role === 'admin' ? 'DIV' : 'Donozo'}
          </span>
        </div>

        {/* 2. قوائم التنقل (Navigation) */}
        <nav className="space-y-6 overflow-y-auto max-h-[65vh] pr-1">
          {/* قسم MENU */}
          <div>
            <p className="text-[10px] font-bold text-zinc-500 tracking-widest px-3 mb-2">MENU</p>
            <div className="space-y-1">{renderList('MENU')}</div>
          </div>

          {/* قسم GENERAL */}
          <div>
            <p className="text-[10px] font-bold text-zinc-500 tracking-widest px-3 mb-2">GENERAL</p>
            <div className="space-y-1">{renderList('GENERAL')}</div>
            <a href="/signOut">
              <button className="flex w-full rounded-xl gap-3 z-10 py-2.5 transition-all duration-300 group items-center px-3 hover:text-red-400 hover:bg-red-500/5 text-zinc-500 tracking-wide text-[15px] font-sans font-medium mt-2"><LogOut className="w-5 h-5" /> Logout</button>
            </a>
          </div>

        </nav>
      </div>

      {/* 3. بطاقة ترقية (تظهر للعميل فقط كمثال، أو يمكنك تركها للجميع) */}
      {role === 'client' && (
        <div className="flex flex-col gap-4 mt-30">
          <div className="relative overflow-hidden bg-linear-to-b from-[#100e1c] to-[#0a090f] border border-[#18213e]/80 rounded-2xl p-4 shadow-xl group">
            <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-[#1a7dff]/10 rounded-full blur-2xl transition-opacity group-hover:opacity-80 pointer-events-none" />

            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#1a7dff]/15 border border-[#1a7dff]/30 rounded-xl text-[#1a7dff]">
                <LayoutGrid className="w-4 h-4" />
              </div>
              <button className="text-zinc-600 hover:text-zinc-400 transition-colors">
                <X size={14} />
              </button>
            </div>

            <h4 className="text-zinc-100 font-bold text-xs mb-1">
              الترقية إلى Pro!
            </h4>
            <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
              قم بالترقية الآن واحصل على وصول غير محدود لكافة مميزات إدارة وجدولة المواعيد الذكية.
            </p>
          </div>
        </div>
      )}

      {/* رقم الإصدار */}
      <div className="text-[10px] text-zinc-600 font-mono font-medium text-center select-none tracking-wider mt-4">
        v1.0.0
      </div>

    </aside>
  );
};

export default Sidebar;