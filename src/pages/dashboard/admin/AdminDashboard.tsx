import React, { useState } from 'react';

// استيراد الصفحات الفرعية الخاصة بالمسؤول
import AdminOverview from './AdminOverview';
import AdminClients from './AdminClients';
import AdminProjects from './AdminProjects';
import AdminTasks from './AdminTasks';
import AdminInvoices from './AdminInvoices';
import AdminPortfolio from './AdminPortfolio';
import AdminSettings from './AdminSettings';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import AdminSupportAndRevisions from './AdminSupportAndRevisions';
import AdminRecords from './AdminRecords';

export const AdminDashboard: React.FC = () => {
  // حالة التبويب النشط داخل لوحة المسؤول
  const [activeTab, setActiveTab] = useState<string>('admin-dash');

  // دالة عرض الصفحة المطلوبة بناءً على التبويب النشط
  const renderContent = () => {
    switch (activeTab) {
      case 'admin-dash': return <AdminOverview setActiveTab={setActiveTab} />;
      case 'admin-clients': return <AdminClients />;
      case 'admin-projects': return <AdminProjects />;
      case 'admin-kanban': return <AdminTasks />;
      case 'admin-invoices': return <AdminInvoices />;
      case 'admin-help': return <AdminSupportAndRevisions />;
      case 'admin-portfolio': return <AdminPortfolio />;
      case 'admin-records': return <AdminRecords />;
      case 'admin-settings': return <AdminSettings />;
      
      default: return <AdminOverview setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex bg-[#111111] gap-4 min-h-screen text-slate-200 font-sans antialiased">

      {/* السايدبار الخاص بالمسؤول */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role="admin" />

      {/* منطقة المحتوى للمسؤول */}
      <div className="flex flex-col flex-1">

        {/* التوب بار بالأعلى */}
        <TopBar role="admin" />

        {/* منطقة المحتوى للعميل */}
        <main className="flex-1 h-full p-4 mt-4  overflow-y-auto w-full rounded-tl-2xl rounded-bl-2xl bg-[#030303] ">
          <div key={activeTab} className="animate-fadeIn h-100">
            {renderContent()}
          </div>
        </main>
      </div>

    </div>
  );
};