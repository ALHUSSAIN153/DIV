"use client";

import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  FileText,
  Briefcase,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

// بيانات محاكاة (Mock Data) للبطاقات الرئيسية
const stats = [
  {
    title: "Total Clients",
    value: "148",
    change: "+12%",
    lastmonth:"18",
    isPositive: true,
    icon: Users,
    color: "from-blue-500/20 to-indigo-500/5",
    iconColor: "text-blue-400"
  },
  {
    title: "Monthly Revenue",
    value: "$12,450",
    change: "+8.2%",
    lastmonth:"$1020.9",
    isPositive: true,
    icon: DollarSign,
    color: "from-emerald-500/20 to-teal-500/5",
    iconColor: "text-emerald-400"
  },
  {
    title: "Pending Invoices",
    value: "9",
    change: "-3",
    lastmonth:"0",
    isPositive: true, // انخفاض الفواتير المعلقة شيء إيجابي
    icon: FileText,
    color: "from-amber-500/20 to-orange-500/5",
    iconColor: "text-amber-400"
  },
  {
    title: "Active Projects",
    value: "24",
    change: "+18%",
    lastmonth:"4",
    isPositive: true,
    icon: Briefcase,
    color: "from-purple-500/20 to-pink-500/5",
    iconColor: "text-purple-400"
  }
];

// بيانات محاكاة للرسم البياني (أرباح الأشهر الأخيرة)
const revenueData = [
  { month: "Jan", amount: 4000, height: "h-24" },
  { month: "Feb", amount: 5500, height: "h-32" },
  { month: "Mar", amount: 7200, height: "h-44" },
  { month: "Apr", amount: 6800, height: "h-40" },
  { month: "May", amount: 9100, height: "h-56" },
  { month: "Jun", amount: 12450, height: "h-72" },
];

// بيانات محاكاة لآخر الفواتير
const recentInvoices = [
  { id: "INV-0012", client: "Ahmad Al-Otaibi", amount: "$1,200", status: "paid", date: "July 15, 2026" },
  { id: "INV-0011", client: "Sami Mansour", amount: "$850", status: "pending", date: "July 14, 2026" },
  { id: "INV-0010", client: "Omar Al-Ghamdi", amount: "$2,400", status: "overdue", date: "July 10, 2026" },
  { id: "INV-0009", client: "Fatima Khalid", amount: "$450", status: "paid", date: "July 08, 2026" },
];

// بيانات محاكاة للنشاط الأخير
const activities = [
  { id: 1, type: "client", text: "New client registered: Ahmad Al-Otaibi", time: "2 hours ago" },
  { id: 2, type: "invoice", text: "Invoice #INV-0011 sent to Sami Mansour", time: "4 hours ago" },
  { id: 3, type: "project", text: "Project 'E-Commerce App' marked as Completed", time: "1 day ago" },
  { id: 4, type: "payment", text: "Received $450 payment from Fatima Khalid", time: "2 days ago" },
];

interface AdminOverviewProps {
  setActiveTab: (tab: string) => void;
}

export default function AdminOverview({ setActiveTab }: AdminOverviewProps) {

  return (
    <div className="min-h-screen text-white p-6 md:p-8 font-sans">

      {/* الهيدر العلوي لصفحة اللوحة */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Welcome back, Admin
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Here's what's happening with your business today.
          </p>
        </div>

        {/* أزرار تفاعلية سريعة */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer">
            Export Report
          </button>

        </div>
      </div>

      {/* 1. شبكة بطاقات الإحصائيات (Stats Cards Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 shadow-2xl overflow-hidden group hover:border-white/10 transition-colors duration-300"
            >
              {/* تأثير متوهج خفيف في زاوية الكرت */}
              <div className={`absolute -right-10 -top-10 w-24 h-24 bg-linear-to-br ${stat.color} rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  {stat.title}
                </span>
                <div className={`p-2 rounded-xl bg-white/5 border border-white/5 ${stat.iconColor}`}>
                  <Icon size={18} />
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <div className="flex gap-2">
                    <h3 className="text-2xl font-bold tracking-tight text-white mb-1">
                      {stat.value}
                    </h3>
                    <span className={`inline-flex items-center text-xs font-bold ${stat.isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {stat.change}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[15px] text-zinc-600 font-medium">last month:</span>
                    <span className="text-[15px] text-zinc-600 font-medium">{stat.lastmonth}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 2. قسم الرسم البياني والنشاط الأخير */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">

        {/* كارت الرسم البياني للأرباح */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                Revenue Growth <TrendingUp size={16} className="text-emerald-400" />
              </h2>
              <p className="text-xs text-zinc-500">Overview of the last 6 months</p>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-400">
              Year 2026
            </div>
          </div>

          {/* أعمدة الرسم البياني المصممة بـ Tailwind */}
          <div className="flex items-end justify-between gap-4 pt-10 h-76 border-b border-zinc-800/60 pb-2">
            {revenueData.map((data, i) => (
              <div key={i} className="flex flex-col items-center flex-1 group">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 mb-2 px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-300">
                  ${data.amount}
                </div>
                <div className={`w-full max-w-12 ${data.height} rounded-t-lg bg-linear-to-t from-indigo-600/40 via-indigo-500/70 to-indigo-400 group-hover:from-indigo-500 group-hover:to-indigo-300 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.2)]`} />
                <span className="text-xs text-zinc-500 mt-3 group-hover:text-zinc-300 transition-colors">
                  {data.month}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* كارت السجل والنشاط الأخير */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 shadow-2xl flex flex-col justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight mb-1">
              Recent Activity
            </h2>
            <p className="text-xs text-zinc-500 mb-6">Real-time updates on your platform</p>

            <div className="space-y-5">
              {activities.map((act) => (
                <div key={act.id} className="flex gap-4">
                  <div className="relative flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                    <div className="w-px flex-1 bg-zinc-800 mt-2" />
                  </div>
                  <div className="pb-1">
                    <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                      {act.text}
                    </p>
                    <span className="text-[10px] text-zinc-600 mt-1 block">
                      {act.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => setActiveTab('admin-records')} className="w-full h-10 rounded-xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200 mt-6">
            View All Logs
          </button>
        </motion.div>

      </div>

      {/* 3. كارت جدول الفواتير الأخيرة (Recent Invoices Table) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Recent Invoices
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">Manage and track your latest billing cycles</p>
          </div>


          <button onClick={() => setActiveTab('admin-invoices')} className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
            View All Invoices →
          </button>


        </div>

        {/* جدول الفواتير المتجاوب */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800/80 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                <th className="pb-4">Invoice ID</th>
                <th className="pb-4">Client</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {recentInvoices.map((invoice, i) => (
                <tr key={i} className="text-sm text-zinc-300 hover:bg-white/1 transition-colors">
                  <td className="py-4 font-mono text-xs text-zinc-500 font-semibold">{invoice.id}</td>
                  <td className="py-4 font-semibold text-white">{invoice.client}</td>
                  <td className="py-4 text-xs text-zinc-500">{invoice.date}</td>
                  <td className="py-4 font-bold text-white">{invoice.amount}</td>
                  <td className="py-4">
                    {invoice.status === "paid" && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 size={12} />
                        Paid
                      </span>
                    )}
                    {invoice.status === "pending" && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        <Clock size={12} />
                        Pending
                      </span>
                    )}
                    {invoice.status === "overdue" && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        <AlertCircle size={12} />
                        Overdue
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

    </div>
  );
}