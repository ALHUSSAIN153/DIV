"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LifeBuoy, 
  Search, 
  AlertCircle, 
  Wrench, 
  HelpCircle, 
  User, 
  MessageSquareCode,
  ArrowUpRight,
  Filter
} from "lucide-react";

// واجهة تعريف تذكرة العميل للمسؤول
interface Ticket {
  id: string;
  clientName: string;
  projectTitle: string;
  type: "revision" | "bug" | "question";
  subject: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in_progress" | "resolved";
  createdAt: string;
}

// بيانات محاكاة أولية للتذاكر القادمة من العملاء (Mock Data)
const initialTickets: Ticket[] = [
  {
    id: "TK-402",
    clientName: "Ahmad Al-Otaibi",
    projectTitle: "Brand E-Commerce App",
    type: "revision",
    subject: "Change checkout button gradient color",
    description: "We need the primary checkout button to match our updated brand guidelines (emerald gradient instead of indigo).",
    priority: "low",
    status: "in_progress",
    createdAt: "July 14, 2026"
  },
  {
    id: "TK-391",
    clientName: "Omar Al-Ghamdi",
    projectTitle: "SaaS API Integration",
    type: "bug",
    subject: "Webhook failing under specific payload",
    description: "The API throws a 500 error whenever the metadata payload contains nested array elements. Needs urgent debug.",
    priority: "high",
    status: "pending",
    createdAt: "July 16, 2026"
  },
  {
    id: "TK-310",
    clientName: "Sami Mansour",
    projectTitle: "Corporate Portal Revamp",
    type: "question",
    subject: "Inquiry about domain transfer timeline",
    description: "How long does the DNS propagation typically take for the new redirect settings?",
    priority: "medium",
    status: "resolved",
    createdAt: "July 05, 2026"
  }
];

export default function AdminSupportAndRevisions() {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "revision" | "bug" | "question">("all");

  // حساب الإحصائيات الفورية للإدارة
  const activeCount = tickets.filter(t => t.status !== "resolved").length;
  const bugsCount = tickets.filter(t => t.type === "bug" && t.status !== "resolved").length;
  const revisionsCount = tickets.filter(t => t.type === "revision" && t.status !== "resolved").length;

  // تصفية التذاكر بحسب خيارات المسؤول
  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = 
      ticket.clientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === "all" ? true : ticket.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  // محاكاة دورة تغيير حالة التذكرة من قبل المسؤول
  const cycleTicketStatus = (id: string) => {
    setTickets(
      tickets.map((t) => {
        if (t.id === id) {
          let nextStatus: Ticket["status"];
          if (t.status === "pending") nextStatus = "in_progress";
          else if (t.status === "in_progress") nextStatus = "resolved";
          else nextStatus = "pending";
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  // دوال مساعدة للألوان والأنماط بناءً على الحالة والنوع
  const getPriorityStyle = (priority: Ticket["priority"]) => {
    switch (priority) {
      case "high": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "medium": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      default: return "bg-zinc-800 text-zinc-500 border-zinc-700/50";
    }
  };

  const getStatusTheme = (status: Ticket["status"]) => {
    switch (status) {
      case "resolved": return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
      case "in_progress": return "bg-indigo-500/10 border-indigo-500/20 text-indigo-400";
      default: return "bg-amber-500/10 border-amber-500/20 text-amber-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          Support & Client Revisions
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Review revision iterations, track core bug logs, and interact with outstanding client queries.
        </p>
      </div>

      {/* لوحة بطاقات التحليل السريع (KPI Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* إجمالي النشط */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <LifeBuoy size={80} className="text-indigo-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Active Tickets
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{activeCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Unresolved requests needing review</p>
        </div>

        {/* تعديلات معلقة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Wrench size={80} className="text-amber-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Pending Revisions
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{revisionsCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Scope adjustments requested by clients</p>
        </div>

        {/* أخطاء برمجية حرجة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <AlertCircle size={80} className="text-rose-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            Critical Bugs
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{bugsCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Active runtime bugs affecting client apps</p>
        </div>
      </div>

      {/* شريط البحث وفلاتر التحكم */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full">
        {/* البحث الذكي */}
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={17} />
          <input
            type="text"
            placeholder="Search by client name, summary, ticket ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
          />
        </div>

        {/* فلترة نوع التذكرة */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <Filter size={16} className="text-zinc-500 hidden sm:block" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as never)}
            className="w-full sm:w-44 h-11 px-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-zinc-300 text-sm focus:outline-none focus:border-indigo-500/50 cursor-pointer"
          >
            <option value="all">All Category Types</option>
            <option value="revision">🛠️ Scope Revisions</option>
            <option value="bug">🐞 System Bugs</option>
            <option value="question">❓ Client Inquiries</option>
          </select>
        </div>
      </div>

      {/* قائمة شبكة عرض الطلبات التفاعلية للمسؤول */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredTickets.map((ticket) => {
            const statusTheme = getStatusTheme(ticket.status);
            
            return (
              <motion.div
                key={ticket.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 relative group"
              >
                <div>
                  {/* ترويسة كرت التذكرة */}
                  <div className="flex items-center justify-between gap-4 border-b border-zinc-900 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-zinc-500">{ticket.id}</span>
                      <span className="text-[10px] text-zinc-600 font-medium">• {ticket.createdAt}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* شارة الأولوية */}
                      <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-extrabold uppercase border ${getPriorityStyle(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                      {/* شارة الحالة القابلة للضغط لتسهيل الإدارة والسداد */}
                      <button 
                        onClick={() => cycleTicketStatus(ticket.id)}
                        className={`px-2 py-0.5 rounded text-[8px] font-bold border transition-all cursor-pointer ${statusTheme}`}
                        title="Click to cycle request status"
                      >
                        {ticket.status.toUpperCase().replace("_", " ")}
                      </button>
                    </div>
                  </div>

                  {/* ملف العميل والمشروع */}
                  <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 mb-1">
                    <User size={12} className="text-zinc-600" />
                    <span>{ticket.clientName}</span>
                    <span className="text-zinc-700">/</span>
                    <span className="text-indigo-400">{ticket.projectTitle}</span>
                  </div>

                  {/* المحتوى والعنوان */}
                  <h3 className="text-sm font-extrabold text-white mb-2 leading-snug group-hover:text-indigo-400 transition-colors">
                    {ticket.subject}
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed font-light line-clamp-3">
                    {ticket.description}
                  </p>
                </div>

                {/* جزء التحكم والإجراءات أسفل كرت المسؤول */}
                <div className="mt-6 pt-3 border-t border-zinc-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-zinc-600 uppercase">
                    {ticket.type === "bug" && <><AlertCircle size={10} className="text-rose-500" /> System Bug</>}
                    {ticket.type === "revision" && <><Wrench size={10} className="text-amber-500" /> Revision Scope</>}
                    {ticket.type === "question" && <><HelpCircle size={10} className="text-indigo-500" /> Client Inquiry</>}
                  </div>

                  <button
                    onClick={() => alert(`Direct layout reply interface for ${ticket.id} coming soon!`)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-950 border border-white/5 hover:border-zinc-800 text-zinc-400 hover:text-white text-[10px] font-bold transition-all cursor-pointer"
                  >
                    Reply
                    <ArrowUpRight size={11} />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* شاشة حالة عدم وجود نتائج */}
      {filteredTickets.length === 0 && (
        <div className="py-20 text-center text-zinc-600 text-sm bg-[#0c0c0e] border border-white/5 rounded-2xl mt-6">
          <MessageSquareCode size={40} className="mx-auto text-zinc-700 mb-2" />
          No client tickets match your search parameters.
        </div>
      )}

    </div>
  );
}