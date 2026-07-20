import React, { useState } from 'react';

// استيراد الصفحات الفرعية الخاصة بالعميل
import ClientOverview from './ClientOverview';
import ClientProjects from './ClientProjects';
import ClientInvoices from './ClientInvoices';
import TopBar from '../components/TopBar';
import { Sidebar } from '../components/Sidebar';
import ClientSupportAndRevisions from './ClientSupportAndRevisions';
import SignOutPage from '../../login/SignOutPage';
import ClientSettings from './ClientSettings';

export const ClientDashboard: React.FC = () => {
  // حالة التبويب النشط داخل لوحة العميل (تبدأ بـ dashboard افتراضياً لتطابق أزرار السايدبار)
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // دالة عرض الصفحة المطلوبة بناءً على التبويب النشط للعميل
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <ClientOverview />;
      case 'tasks': // مشاريع العميل أو مهامه
        return <ClientProjects />;
      case 'analytics': // الفواتير أو التحليلات المخصصة له
        return <ClientInvoices />;
      case 'help': // الدعم الفني
        return <ClientSupportAndRevisions />;
      case 'settings': // الإعدادات
        return <ClientSettings />;
      case 'logout': // الإعدادات
        return <SignOutPage />;
      default:
        return <ClientOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#111111] text-slate-200 font-sans antialiased gap-4">

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role="client" />

      {/* منطقة المحتوى الجانبية للتوب بار والمحتوى الرئيسي */}
      <div className="flex flex-col flex-1">

        {/* التوب بار بالأعلى */}
        <TopBar role="client" />

        {/* منطقة المحتوى للعميل */}
        <main className="flex-1 h-full overflow-auto p-4 mt-4  overflow-y-auto w-full rounded-tl-2xl rounded-bl-2xl bg-[#030303]">
          <div key={activeTab} className="animate-fadeIn h-100">
            {renderContent()}
          </div>
        </main>
      </div>

    </div>
  );
};