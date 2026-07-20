"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  CreditCard, 
  CheckCircle, 
  ArrowUpRight, 
  Clock, 
  Download, 
  X,
  ShieldCheck
} from "lucide-react";

// واجهة تعريف فاتورة العميل (TypeScript Interface)
interface ClientInvoice {
  id: string;
  projectTitle: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  issuedDate: string;
  dueDate: string;
}

// بيانات محاكاة أولية لفواتير العميل (Mock Data)
const initialClientInvoices: ClientInvoice[] = [
  {
    id: "INV-201",
    projectTitle: "SaaS API Integration",
    amount: 1850,
    status: "pending",
    issuedDate: "Jul 10, 2026",
    dueDate: "Jul 28, 2026"
  },
  {
    id: "INV-194",
    projectTitle: "Brand E-Commerce App (Milestone 1)",
    amount: 3200,
    status: "paid",
    issuedDate: "Jun 15, 2026",
    dueDate: "Jun 30, 2026"
  },
  {
    id: "INV-182",
    projectTitle: "Corporate Portal Revamp (Final Delivery)",
    amount: 1500,
    status: "paid",
    issuedDate: "May 20, 2026",
    dueDate: "Jun 05, 2026"
  },
  {
    id: "INV-175",
    projectTitle: "Consultation & System Architecture Review",
    amount: 850,
    status: "overdue",
    issuedDate: "May 01, 2026",
    dueDate: "May 15, 2026"
  }
];

export default function ClientInvoices() {
  const [invoices, setInvoices] = useState<ClientInvoice[]>(initialClientInvoices);
  const [selectedInvoice, setSelectedInvoice] = useState<ClientInvoice | null>(null);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  // حساب الملخصات المالية للعميل
  const totalBalanceDue = invoices
    .filter(inv => inv.status !== "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const pendingBillsCount = invoices.filter(inv => inv.status !== "paid").length;

  const totalPaid = invoices
    .filter(inv => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);

  // فتح نافذة الدفع لفاتورة معينة
  const openPaymentModal = (invoice: ClientInvoice) => {
    setSelectedInvoice(invoice);
    setIsPayModalOpen(true);
  };

  // محاكاة سداد الفاتورة بنجاح
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    setIsPaying(true);

    // محاكاة استجابة بوابة الدفع
    setTimeout(() => {
      setInvoices(
        invoices.map((inv) => {
          if (inv.id === selectedInvoice.id) {
            return { ...inv, status: "paid" };
          }
          return inv;
        })
      );
      setIsPaying(false);
      setIsPayModalOpen(false);
      setSelectedInvoice(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen  text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          Billing & Invoices
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Review your transaction history, check due dates, and settle pending payments securely.
        </p>
      </div>

      {/* كروت الملخص المالي السريع (Billing Status Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* المبالغ المطلوبة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Clock size={80} className="text-amber-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Total Balance Due
          </div>
          <span className="text-3xl font-black tracking-tight text-white">${totalBalanceDue.toLocaleString()}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Sum of your unpaid and overdue invoices</p>
        </div>

        {/* عدد الفواتير المعلقة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <FileText size={80} className="text-indigo-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Pending Bills
          </div>
          <span className="text-3xl font-black tracking-tight text-white">{pendingBillsCount}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Invoices awaiting settlement actions</p>
        </div>

        {/* المبالغ المسددة */}
        <div className="p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <CheckCircle size={80} className="text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Total Paid
          </div>
          <span className="text-3xl font-black tracking-tight text-white">${totalPaid.toLocaleString()}</span>
          <p className="text-[10px] text-zinc-600 mt-2">Total cleared funds processed securely</p>
        </div>
      </div>

      {/* جدول الفواتير التاريخي (Billing History Table) */}
      <div className="bg-[#0c0c0e] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-5 border-b border-zinc-900 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Statement & Invoice History</h2>
          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-zinc-950 border border-zinc-900 text-zinc-500">
            SECURE PORTAL
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-900/60 bg-black/10">
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Invoice ID</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Project / Service</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Amount</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Status</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Issued Date</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Due Date</th>
                <th className="p-4 md:p-5 text-zinc-500 text-[10px] uppercase font-bold tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/40">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-white/0.5 transition-colors group">
                  {/* رقم الفاتورة */}
                  <td className="p-4 md:p-5 text-xs font-mono font-bold text-zinc-500 group-hover:text-indigo-400 transition-colors">
                    {invoice.id}
                  </td>

                  {/* تفاصيل الخدمة */}
                  <td className="p-4 md:p-5 text-sm font-bold text-white">
                    {invoice.projectTitle}
                  </td>

                  {/* القيمة */}
                  <td className="p-4 md:p-5 text-sm font-black text-white">
                    ${invoice.amount.toLocaleString()}
                  </td>

                  {/* الحالة */}
                  <td className="p-4 md:p-5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      invoice.status === "paid"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : invoice.status === "pending"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}>
                      {invoice.status.toUpperCase()}
                    </span>
                  </td>

                  {/* تاريخ الإصدار */}
                  <td className="p-4 md:p-5 text-xs text-zinc-500">
                    {invoice.issuedDate}
                  </td>

                  {/* تاريخ الاستحقاق */}
                  <td className="p-4 md:p-5 text-xs text-zinc-400 font-medium">
                    {invoice.dueDate}
                  </td>

                  {/* السداد أو التنزيل */}
                  <td className="p-4 md:p-5 text-right">
                    {invoice.status !== "paid" ? (
                      <button
                        onClick={() => openPaymentModal(invoice)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-200 text-black text-[10px] font-extrabold transition-all cursor-pointer shadow-lg"
                      >
                        Settle Payment
                        <ArrowUpRight size={12} />
                      </button>
                    ) : (
                      <button
                        className="p-2 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white transition-all cursor-pointer inline-flex"
                        title="Download Receipt (PDF)"
                        onClick={() => alert("Receipt download simulated successfully!")}
                      >
                        <Download size={13} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* نافذة دفع الفواتير الآمنة (Secure Payment Modal Simulator) */}
      <AnimatePresence>
        {isPayModalOpen && selectedInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setIsPayModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative z-10 w-full max-w-md bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl"
            >
              {/* الرأس */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={20} className="text-emerald-400" />
                  <h3 className="text-lg font-bold text-white">Secure Checkout</h3>
                </div>
                <button 
                  onClick={() => setIsPayModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* تفاصيل الفاتورة المراد دفعها */}
              <div className="p-4 rounded-xl bg-black/40 border border-zinc-900 mb-6 space-y-2">
                <div className="flex justify-between text-xs text-zinc-500">
                  <span>Invoice ID:</span>
                  <span className="font-mono font-bold text-zinc-300">{selectedInvoice.id}</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-500">
                  <span>Description:</span>
                  <span className="font-semibold text-zinc-300 text-right max-w-50 truncate">{selectedInvoice.projectTitle}</span>
                </div>
                <hr className="border-zinc-900/60 my-2" />
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-zinc-400">Total Due Amount:</span>
                  <span className="text-xl font-black text-white">${selectedInvoice.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* نموذج محاكاة إدخال البطاقة البنكية */}
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                {/* رقم البطاقة */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                    <input
                      type="text"
                      required
                      placeholder="4111 •••• •••• ••••"
                      maxLength={19}
                      className="w-full h-11 pl-11 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-700 text-sm focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* تاريخ الانتهاء */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM / YY"
                      maxLength={5}
                      className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-700 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-center font-mono"
                    />
                  </div>

                  {/* رمز التحقق CVV */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">CVV / CVC</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      maxLength={3}
                      className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-700 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-center font-mono"
                    />
                  </div>
                </div>

                {/* زر السداد التفاعلي */}
                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full h-11 rounded-xl bg-white hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-600 text-black text-xs font-extrabold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 mt-2 shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
                >
                  {isPaying ? (
                    <span className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                  ) : (
                    <ShieldCheck size={14} />
                  )}
                  {isPaying ? "Processing Payment..." : `Authorize Payment • $${selectedInvoice.amount.toLocaleString()}`}
                </button>

                <p className="text-[10px] text-center text-zinc-600 pt-2">
                  🔒 Payments are encrypted end-to-end. Your actual card details are never saved.
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}