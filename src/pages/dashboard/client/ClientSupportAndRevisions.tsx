"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LifeBuoy, 
  Send, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Wrench,
  HelpCircle
} from "lucide-react";

// واجهات تعريف البيانات (TypeScript Interfaces)
interface SupportTicket {
  id: string;
  projectTitle: string;
  type: "revision" | "bug" | "question";
  subject: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in_progress" | "resolved";
  createdAt: string;
}

// بيانات محاكاة أولية لتذاكر الدعم وطلبات التعديل (Mock Data)
const initialTickets: SupportTicket[] = [
  {
    id: "TK-402",
    projectTitle: "Brand E-Commerce App",
    type: "revision",
    subject: "Change checkout button gradient color",
    description: "We need the primary checkout button to match our updated brand guidelines (emerald gradient instead of indigo).",
    priority: "low",
    status: "in_progress",
    createdAt: "Jul 14, 2026"
  },
  {
    id: "TK-391",
    projectTitle: "SaaS API Integration",
    type: "bug",
    subject: "Webhook failing under specific payload",
    description: "The API throws a 500 error whenever the metadata payload contains nested array elements. Needs urgent debug.",
    priority: "high",
    status: "pending",
    createdAt: "Jul 16, 2026"
  },
  {
    id: "TK-310",
    projectTitle: "Corporate Portal Revamp",
    type: "question",
    subject: "Inquiry about domain transfer timeline",
    description: "How long does the DNS propagation typically take for the new redirect settings?",
    priority: "medium",
    status: "resolved",
    createdAt: "Jul 05, 2026"
  }
];

export default function ClientSupportAndRevisions() {
  const [tickets, setTickets] = useState<SupportTicket[]>(initialTickets);
  const [formType, setFormType] = useState<"revision" | "bug" | "question">("revision");
  const [projectTitle, setProjectTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");

  // معالجة إرسال طلب جديد ومحاكاة إضافته فورا للقائمة
  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle || !subject || !description) return;

    const newTicket: SupportTicket = {
      id: `TK-${Math.floor(100 + Math.random() * 900)}`,
      projectTitle,
      type: formType,
      subject,
      description,
      priority,
      status: "pending",
      createdAt: "Today"
    };

    setTickets([newTicket, ...tickets]);

    // تفريغ المدخلات بعد الإرسال
    setSubject("");
    setDescription("");
    setProjectTitle("");
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          Support & Revisions
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Need a layout change, discovered a bug, or have general questions? Open a ticket below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* القسم الأيمن (5/12): نموذج إرسال طلب جديد */}
        <div className="lg:col-span-5 bg-[#0c0c0e] border border-white/5 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-2 mb-6">
            <LifeBuoy size={18} className="text-indigo-400" />
            <h2 className="text-base font-bold text-white">Create New Request</h2>
          </div>

          <form onSubmit={handleSubmitTicket} className="space-y-4">
            {/* نوع الطلب (Type Switcher) */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Request Type</label>
              <div className="grid grid-cols-3 gap-2 bg-black/40 p-1 rounded-xl border border-zinc-900">
                {(["revision", "bug", "question"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormType(type)}
                    className={`py-1.5 rounded-lg text-[10px] font-extrabold transition-all uppercase cursor-pointer ${
                      formType === type
                        ? "bg-white text-black"
                        : "text-zinc-500 hover:text-white"
                    }`}
                  >
                    {type === "bug" ? "🐞 Bug" : type === "revision" ? "🛠️ Edit" : "❓ Ask"}
                  </button>
                ))}
              </div>
            </div>

            {/* اسم المشروع المرتبط */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Target Project</label>
              <input
                type="text"
                required
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="e.g. Brand E-Commerce App"
                className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-all"
              />
            </div>

            {/* عنوان التذكرة */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Subject Summary</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief title of your edit or question"
                className="w-full h-10 px-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-all"
              />
            </div>

            {/* تفاصيل التعديل أو المشكلة */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Detailed Description</label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe exactly what needs adjustment. Include references or step-by-step reproduction if it is a bug."
                className="w-full p-4 rounded-xl bg-black/40 border border-zinc-800 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 transition-all resize-none leading-relaxed"
              />
            </div>

            {/* اختيار الأولوية */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as never)}
                className="w-full h-10 px-4 rounded-xl bg-[#030303] border border-zinc-800 text-xs text-zinc-400 focus:outline-none focus:border-zinc-500 transition-all cursor-pointer"
              >
                <option value="low">🟢 Low - Flexible timeline</option>
                <option value="medium">🟡 Medium - Standard response</option>
                <option value="high">🔴 High - Blocks testing/production</option>
              </select>
            </div>

            {/* زر الإرسال التفاعلي */}
            <button
              type="submit"
              className="w-full h-10 mt-2 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-extrabold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Send size={12} />
              Submit Ticket
            </button>
          </form>
        </div>

        {/* القسم الأيسر (7/12): قائمة التذاكر الحالية وحالاتها */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">My Support Tickets ({tickets.length})</h2>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {tickets.map((ticket) => (
                <motion.div
                  key={ticket.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="p-5 rounded-2xl bg-[#0c0c0e] border border-white/5 space-y-4 hover:border-zinc-800/80 transition-all"
                >
                  {/* شريط البيانات العلوي */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-950 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-zinc-500">{ticket.id}</span>
                      <span className="text-[10px] text-zinc-600 font-medium">• {ticket.createdAt}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* مستوى الأهمية */}
                      <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-extrabold ${
                        ticket.priority === "high"
                          ? "bg-red-500/10 text-red-400"
                          : ticket.priority === "medium"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-zinc-900 text-zinc-500"
                      }`}>
                        {ticket.priority.toUpperCase()}
                      </span>

                      {/* حالة التذكرة */}
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold border flex items-center gap-1 ${
                        ticket.status === "resolved"
                          ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/10"
                          : ticket.status === "in_progress"
                          ? "bg-indigo-500/5 text-indigo-400 border-indigo-500/10"
                          : "bg-amber-500/5 text-amber-400 border-amber-500/10"
                      }`}>
                        {ticket.status === "resolved" && <CheckCircle size={8} />}
                        {ticket.status === "in_progress" && <Clock size={8} />}
                        {ticket.status === "pending" && <AlertTriangle size={8} />}
                        {ticket.status.replace("_", " ").toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* التفاصيل والعناوين */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-indigo-400 font-bold block">{ticket.projectTitle}</span>
                    <h3 className="text-sm font-bold text-white leading-snug">{ticket.subject}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light mt-2">{ticket.description}</p>
                  </div>

                  {/* الرمز البصري لنوع التذكرة في الخلفية أو الأسفل */}
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-zinc-600 uppercase pt-2 border-t border-zinc-950">
                    {ticket.type === "bug" && (
                      <>
                        <AlertTriangle size={10} className="text-red-500" />
                        <span>Critical Bug Fix Report</span>
                      </>
                    )}
                    {ticket.type === "revision" && (
                      <>
                        <Wrench size={10} className="text-amber-500" />
                        <span>Scope Revision Edit</span>
                      </>
                    )}
                    {ticket.type === "question" && (
                      <>
                        <HelpCircle size={10} className="text-indigo-500" />
                        <span>General Q&A Inquiry</span>
                      </>
                    )}
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>

    </div>
  );
}