"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Briefcase, 
  ArrowUpRight, 
  CheckCircle,
  FileText,
  DollarSign
} from "lucide-react";

// واجهات تعريف البيانات (TypeScript Interfaces)
interface ClientProject {
  id: string;
  name: string;
  progress: number; // 0 to 100
  status: "in_progress" | "under_review" | "completed";
  deadline: string;
}

interface ClientInvoice {
  id: string;
  amount: number;
  status: "paid" | "pending";
  dueDate: string;
}

// بيانات محاكاة أولية خاصة بالعميل (Mock Data)
const initialProjects: ClientProject[] = [
  {
    id: "CP-1",
    name: "Brand E-Commerce App",
    progress: 75,
    status: "in_progress",
    deadline: "Aug 15, 2026"
  },
  {
    id: "CP-2",
    name: "Corporate Portal Revamp",
    progress: 100,
    status: "completed",
    deadline: "Jul 10, 2026"
  },
  {
    id: "CP-3",
    name: "SaaS API Integration",
    progress: 20,
    status: "in_progress",
    deadline: "Sep 05, 2026"
  }
];

const initialInvoices: ClientInvoice[] = [
  {
    id: "INV-204",
    amount: 1850,
    status: "pending",
    dueDate: "Jul 28, 2026"
  },
  {
    id: "INV-201",
    amount: 3200,
    status: "paid",
    dueDate: "Jun 30, 2026"
  }
];

export default function ClientOverview() {
  const [projects] = useState<ClientProject[]>(initialProjects);
  const [invoices, setInvoices] = useState<ClientInvoice[]>(initialInvoices);

  // حساب الإحصائيات السريعة للعميل
  const activeProjectsCount = projects.filter(p => p.status !== "completed").length;
  const pendingInvoicesCount = invoices.filter(i => i.status === "pending").length;
  const pendingAmount = invoices
    .filter(i => i.status === "pending")
    .reduce((sum, inv) => sum + inv.amount, 0);

  // محاكاة دفع الفاتورة مباشرة من البوابة لتجربة تفاعلية
  const handlePayInvoice = (id: string) => {
    setInvoices(
      invoices.map((inv) => {
        if (inv.id === id) {
          return { ...inv, status: "paid" };
        }
        return inv;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          Welcome Back!
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Here is a quick overview of your active projects, timeline milestones, and pending invoices.
        </p>
      </div>

      {/* بطاقات الإحصائيات الثلاثية للعميل (Client Quick Widgets) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* كرت المشاريع الجارية */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Briefcase size={80} className="text-indigo-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Active Projects
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{activeProjectsCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Projects currently in production</p>
        </div>

        {/* كرت عدد الفواتير المعلقة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <FileText size={80} className="text-amber-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Unpaid Invoices
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{pendingInvoicesCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Awaiting your secure payment</p>
        </div>

        {/* كرت المبالغ المستحقة بانتظار الدفع */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <DollarSign size={80} className="text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Total Balance Due
          </div>
          <span className="text-3xl font-black tracking-tight text-white">${pendingAmount.toLocaleString()}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Required to clear outstanding bills</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* القسم الأيمن (2/3): قائمة المشاريع النشطة ومعدلات تقدمها */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Project Tracker</h2>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
              LIVE STATE
            </span>
          </div>

          <div className="space-y-4">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="p-5 rounded-2xl bg-[#0c0c0e] border border-white/5 space-y-4 hover:border-zinc-800/80 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{project.name}</h3>
                    <p className="text-[10px] text-zinc-500">Deadline: {project.deadline}</p>
                  </div>
                  
                  {/* شارة الحالة الذكية */}
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                    project.status === "completed" 
                      ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/10" 
                      : "bg-indigo-500/5 text-indigo-400 border-indigo-500/10"
                  }`}>
                    {project.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>

                {/* شريط التقدم الرشيق (Progress Bar) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-zinc-500">
                    <span>Development Progress</span>
                    <span className="text-white">{project.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        project.status === "completed" ? "bg-emerald-500" : "bg-indigo-500"
                      }`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* القسم الأيسر (1/3): قائمة الفواتير وحالات الدفع المستعجلة */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Outstanding Bills</h2>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {invoices.map((invoice) => (
                <motion.div
                  key={invoice.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-5 rounded-2xl bg-[#0c0c0e] border border-white/5 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold text-zinc-500 block">{invoice.id}</span>
                    <span className="text-base font-black text-white">${invoice.amount.toLocaleString()}</span>
                    <span className="text-[10px] text-zinc-600 block">Due: {invoice.dueDate}</span>
                  </div>

                  {/* إجراء الدفع السريع أو الشارة في حال تم السداد */}
                  {invoice.status === "pending" ? (
                    <button
                      onClick={() => handlePayInvoice(invoice.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-200 text-black text-[10px] font-extrabold transition-all cursor-pointer shadow-lg"
                    >
                      Pay Now
                      <ArrowUpRight size={12} />
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      <CheckCircle size={10} />
                      PAID
                    </span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {invoices.length === 0 && (
              <div className="py-12 text-center text-zinc-600 text-xs bg-[#0c0c0e] border border-white/5 rounded-2xl">
                No invoices registered to your portal.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}