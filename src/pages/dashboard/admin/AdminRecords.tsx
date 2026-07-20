"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, 
  Search, 
  Filter, 
  AlertTriangle, 
  Info, 
  FileSpreadsheet, 
  RefreshCw, 
  Trash2,
  Clock
} from "lucide-react";

// واجهة تعريف سجل النظام (TypeScript Interface)
interface ActivityLog {
  id: string;
  operator: string;
  action: string;
  section: string;
  level: "info" | "warning" | "error";
  timestamp: string;
}

// بيانات محاكاة أولية لسجلات النظام (Mock Data)
const initialLogs: ActivityLog[] = [
  {
    id: "LOG-901",
    operator: "Admin (Ahmad)",
    action: "Updated project scope progress to 65%",
    section: "Projects Tracker",
    level: "info",
    timestamp: "2026-07-19 09:12"
  },
  {
    id: "LOG-902",
    operator: "System (Stripe)",
    action: "Webhook failure: Signature verification failed",
    section: "Billing & Invoices",
    level: "error",
    timestamp: "2026-07-19 08:45"
  },
  {
    id: "LOG-903",
    operator: "Admin (Ahmad)",
    action: "Approved new client registration request",
    section: "Client Management",
    level: "info",
    timestamp: "2026-07-18 17:30"
  },
  {
    id: "LOG-904",
    operator: "System (Backup)",
    action: "Database backup completed with minor warnings",
    section: "System Core",
    level: "warning",
    timestamp: "2026-07-18 03:00"
  },
  {
    id: "LOG-905",
    operator: "Client (Omar)",
    action: "Opened a high-priority support ticket",
    section: "Support & Revisions",
    level: "warning",
    timestamp: "2026-07-16 11:20"
  }
];

export default function AdminRecords() {
  const [logs, setLogs] = useState<ActivityLog[]>(initialLogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<"all" | "info" | "warning" | "error">("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // حساب إحصائيات السجلات فورا
  const totalRecords = logs.length;
  const errorCount = logs.filter(log => log.level === "error").length;
  const warningCount = logs.filter(log => log.level === "warning").length;

  // تصفية السجلات بناءً على خيارات البحث والفلتر
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = 
      log.operator.toLowerCase().includes(searchQuery.toLowerCase()) || 
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) || 
      log.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLevel = levelFilter === "all" ? true : log.level === levelFilter;

    return matchesSearch && matchesLevel;
  });

  // محاكاة تحديث وجلب السجلات الجديدة
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  // حذف سجل معين من الأرشيف (محاكاة)
  const handleDeleteLog = (id: string) => {
    if (confirm("Are you sure you want to remove this log entry from current session?")) {
      setLogs(logs.filter(log => log.id !== id));
    }
  };

  // دالة مساعدة لتحديد نمط الأيقونة ولونها حسب مستوى السجل
  const getLevelBadge = (level: ActivityLog["level"]) => {
    switch (level) {
      case "error":
        return {
          bg: "bg-rose-500/10 border-rose-500/20 text-rose-400",
          icon: <AlertTriangle size={12} className="text-rose-400" />
        };
      case "warning":
        return {
          bg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
          icon: <AlertTriangle size={12} className="text-amber-400" />
        };
      default:
        return {
          bg: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
          icon: <Info size={12} className="text-indigo-400" />
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            System Records & Logs
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Audit system operations, review diagnostic runtimes, and track administrator event lines.
          </p>
        </div>
        
        {/* أزرار الإجراءات العلوية */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <button 
            onClick={handleRefresh}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0c0c0e] hover:bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white transition-all cursor-pointer"
            title="Refresh Logs"
          >
            <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} />
          </button>
          
          <button 
            onClick={() => alert("Simulating CSV / Spreadsheet export successfully!")}
            className="flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all cursor-pointer shadow-lg"
          >
            <FileSpreadsheet size={15} />
            Export Report
          </button>
        </div>
      </div>

      {/* لوحة الكروت الإحصائية الثلاثية للتقارير (KPI Stats Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* إجمالي السجلات */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Database size={80} className="text-indigo-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Total Audited Entries
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{totalRecords}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Historical operations cached</p>
        </div>

        {/* التحذيرات */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <AlertTriangle size={80} className="text-amber-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            System Warnings
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{warningCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Non-blocking operational anomalies</p>
        </div>

        {/* الأخطاء الحرجة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <AlertTriangle size={80} className="text-rose-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            Critical Exceptions
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{errorCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Blocking runtime API exceptions</p>
        </div>
      </div>

      {/* شريط البحث وتصفية مستويات الأخطاء */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full">
        {/* حقل البحث الذكي */}
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={17} />
          <input
            type="text"
            placeholder="Search logs by operator, action statement, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
          />
        </div>

        {/* قائمة تصفية مستويات الأحداث */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <Filter size={16} className="text-zinc-500 hidden sm:block" />
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as never)}
            className="w-full sm:w-44 h-11 px-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-zinc-300 text-sm focus:outline-none focus:border-indigo-500/50 cursor-pointer"
          >
            <option value="all">All Level Streams</option>
            <option value="info">🔵 Info Logs</option>
            <option value="warning">🟡 Warning Logs</option>
            <option value="error">🔴 Error Exceptions</option>
          </select>
        </div>
      </div>

      {/* جدول عرض السجلات والنشاطات (Activity Logs Table) */}
      <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 bg-black/20">
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Log ID</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Operator</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Action Description</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Section</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Level</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider"><span className="flex items-center gap-1"><Clock size={12}/> Timestamp</span></th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider text-right">Clear</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/60">
              <AnimatePresence initial={false}>
                {filteredLogs.map((log) => {
                  const levelTheme = getLevelBadge(log.level);
                  
                  return (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="hover:bg-white/0.5 transition-colors group"
                    >
                      {/* معرف السجل */}
                      <td className="p-4 md:p-5 text-xs font-mono text-zinc-500 group-hover:text-indigo-400 transition-colors">
                        {log.id}
                      </td>

                      {/* القائم بالعملية */}
                      <td className="p-4 md:p-5 text-xs font-bold text-white">
                        {log.operator}
                      </td>

                      {/* تفاصيل الحدث */}
                      <td className="p-4 md:p-5 text-xs text-zinc-300 font-light leading-relaxed max-w-xs md:max-w-md truncate" title={log.action}>
                        {log.action}
                      </td>

                      {/* القسم المتأثر */}
                      <td className="p-4 md:p-5 text-[11px] font-semibold text-zinc-400">
                        {log.section}
                      </td>

                      {/* مستوى الخطورة */}
                      <td className="p-4 md:p-5">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border flex items-center gap-1 w-max ${levelTheme.bg}`}>
                          {levelTheme.icon}
                          {log.level.toUpperCase()}
                        </span>
                      </td>

                      {/* التوقيت الزمني */}
                      <td className="p-4 md:p-5 text-xs font-mono text-zinc-600">
                        {log.timestamp}
                      </td>

                      {/* إجراء الحذف الإداري المؤقت */}
                      <td className="p-4 md:p-5 text-right">
                        <button
                          onClick={() => handleDeleteLog(log.id)}
                          className="p-2 rounded-lg bg-red-500/0 hover:bg-red-500/10 text-zinc-600 hover:text-red-400 transition-all cursor-pointer inline-flex"
                          title="Clear Log Entry"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>

              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-zinc-600 text-sm font-medium">
                    <Database size={36} className="mx-auto text-zinc-800 mb-2" />
                    No activity logs registered matching the filter inputs.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}