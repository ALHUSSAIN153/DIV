"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  Search, 
  Plus, 
  DollarSign, 
  X, 
  Trash2, 
  Filter, 
  Clock, 
  TrendingUp,
  CreditCard,
} from "lucide-react";

// واجهة تعريف الفاتورة (TypeScript Interface)
interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  issuedDate: string;
  dueDate: string;
}

// بيانات محاكاة أولية للفواتير (Mock Data)
const initialInvoices: Invoice[] = [
  {
    id: "INV-101",
    clientName: "Ahmad Al-Otaibi",
    amount: 1500,
    status: "paid",
    issuedDate: "Jul 01, 2026",
    dueDate: "Jul 15, 2026"
  },
  {
    id: "INV-102",
    clientName: "Omar Al-Ghamdi",
    amount: 4200,
    status: "pending",
    issuedDate: "Jul 10, 2026",
    dueDate: "Jul 25, 2026"
  },
  {
    id: "INV-103",
    clientName: "Sami Mansour",
    amount: 850,
    status: "paid",
    issuedDate: "Jun 20, 2026",
    dueDate: "Jul 05, 2026"
  },
  {
    id: "INV-104",
    clientName: "Fatima Khalid",
    amount: 1350,
    status: "overdue",
    issuedDate: "Jun 01, 2026",
    dueDate: "Jun 15, 2026"
  }
];

export default function AdminInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "paid" | "pending" | "overdue">("all");

  // حالات النافذة المنبثقة لإصدار فاتورة جديدة
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newDueDate, setNewDueDate] = useState("");

  // حساب الإحصائيات المالية الإجمالية
  const totalRevenue = invoices
    .filter(inv => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const pendingAmount = invoices
    .filter(inv => inv.status === "pending")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.amount, 0);

  // تصفية الفواتير بحسب البحث والفلترة المحددة
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch = inv.clientName.toLowerCase().includes(searchQuery.toLowerCase()) || inv.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" ? true : inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // إضافة فاتورة جديدة (محاكاة)
  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !newAmount) return;

    const newInvoice: Invoice = {
      id: `INV-${100 + invoices.length + 1}`,
      clientName: newClientName,
      amount: Number(newAmount),
      status: "pending",
      issuedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      dueDate: newDueDate || "No limit"
    };

    setInvoices([newInvoice, ...invoices]);

    // تصفير البيانات وإغلاق المودال
    setNewClientName("");
    setNewAmount("");
    setNewDueDate("");
    setIsModalOpen(false);
  };

  // حذف فاتورة (محاكاة)
  const handleDeleteInvoice = (id: string) => {
    if (confirm("Are you sure you want to delete this invoice?")) {
      setInvoices(invoices.filter((inv) => inv.id !== id));
    }
  };

  // تغيير حالة الفاتورة عند الضغط عليها لتسهيل الإدارة المباشرة
  const toggleInvoiceStatus = (id: string) => {
    setInvoices(
      invoices.map((inv) => {
        if (inv.id === id) {
          let nextStatus: "paid" | "pending" | "overdue";
          if (inv.status === "pending") nextStatus = "paid";
          else if (inv.status === "paid") nextStatus = "overdue";
          else nextStatus = "pending";

          return { ...inv, status: nextStatus };
        }
        return inv;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Billing & Invoices
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Track transactions, monitor financial performance, and issue new client invoices.
          </p>
        </div>
        
        {/* زر إصدار فاتورة جديدة */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all duration-200 cursor-pointer self-start md:self-auto shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
        >
          <Plus size={16} />
          Create Invoice
        </button>
      </div>

      {/* الكروت الإحصائية الثلاثية (Financial Status Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* كرت الإيرادات المحصلة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp size={80} className="text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Total Revenue
          </div>
          <span className="text-3xl font-black tracking-tight text-white">${totalRevenue.toLocaleString()}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Paid & cleared invoices</p>
        </div>

        {/* كرت المبالغ المعلقة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Clock size={80} className="text-amber-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Pending Funds
          </div>
          <span className="text-3xl font-black tracking-tight text-white">${pendingAmount.toLocaleString()}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Awaiting client payment action</p>
        </div>

        {/* كرت إجمالي الفواتير الصادرة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <CreditCard size={80} className="text-indigo-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Total Invoiced
          </div>
          <span className="text-3xl font-black tracking-tight text-white">${totalInvoiced.toLocaleString()}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Sum of all generated bills</p>
        </div>
      </div>

      {/* البحث والفلترة */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full">
        {/* شريط البحث */}
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Search by invoice ID or client name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
          />
        </div>

        {/* فلترة الحالات */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <Filter size={16} className="text-zinc-500 hidden sm:block" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as never)}
            className="w-full sm:w-44 h-11 px-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-zinc-300 text-sm focus:outline-none focus:border-indigo-500/50 cursor-pointer"
          >
            <option value="all">All Invoices</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      {/* جدول الفواتير (Invoices List / Table) */}
      <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 bg-black/20">
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Invoice ID</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Client</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Amount</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Status</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Issued Date</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Due Date</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/60">
              <AnimatePresence initial={false}>
                {filteredInvoices.map((invoice) => (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="hover:bg-white/1 transition-colors group"
                  >
                    {/* معرف الفاتورة */}
                    <td className="p-4 md:p-5 text-xs font-mono font-bold text-zinc-400 group-hover:text-indigo-400 transition-colors">
                      {invoice.id}
                    </td>

                    {/* اسم العميل */}
                    <td className="p-4 md:p-5 text-sm font-bold text-white">
                      {invoice.clientName}
                    </td>

                    {/* القيمة المالية */}
                    <td className="p-4 md:p-5 text-sm font-black text-white">
                      ${invoice.amount.toLocaleString()}
                    </td>

                    {/* الحالة */}
                    <td className="p-4 md:p-5">
                      <button
                        onClick={() => toggleInvoiceStatus(invoice.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                          invoice.status === "paid"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                            : invoice.status === "pending"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                            : "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20"
                        }`}
                        title="Click to change status"
                      >
                        {invoice.status.toUpperCase()}
                      </button>
                    </td>

                    {/* تاريخ الإصدار */}
                    <td className="p-4 md:p-5 text-xs text-zinc-500">
                      {invoice.issuedDate}
                    </td>

                    {/* تاريخ الاستحقاق */}
                    <td className="p-4 md:p-5 text-xs text-zinc-400 font-medium">
                      {invoice.dueDate}
                    </td>

                    {/* حذف الفاتورة */}
                    <td className="p-4 md:p-5 text-right">
                      <button
                        onClick={() => handleDeleteInvoice(invoice.id)}
                        className="p-2 rounded-lg bg-red-500/5 hover:bg-red-500/15 border border-red-500/10 text-red-400 hover:text-red-300 transition-all cursor-pointer inline-flex"
                        title="Delete Invoice"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-500 text-sm">
                    <FileText size={36} className="mx-auto text-zinc-700 mb-2" />
                    No invoices match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* نافذة إضافة فاتورة جديدة (Generate Invoice Modal) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative z-10 w-full max-w-md bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Issue New Invoice</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateInvoice} className="space-y-5">
                {/* اسم العميل */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Client Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmad Al-Otaibi"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* القيمة المالية */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Amount ($) *</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                    <input
                      type="number"
                      required
                      placeholder="e.g. 1500"
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      className="w-full h-11 pl-9 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* تاريخ الاستحقاق */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Due Date</label>
                  <input
                    type="text"
                    placeholder="e.g. Aug 10, 2026"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* أزرار التحكم */}
                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold tracking-wide transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-11 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all cursor-pointer"
                  >
                    Issue Invoice
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}