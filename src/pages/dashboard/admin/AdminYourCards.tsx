"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  DollarSign, 
  X, 
  Trash2, 
  TrendingUp,
  CreditCard,
  ShieldCheck,
  MoreVertical,
  Copy,
  Sliders,
  MapPin,
  RefreshCw
} from "lucide-react";

// واجهة تعريف الفاتورة المقترنة بنظام البطاقات (TypeScript Interface)
interface InvoiceCard {
  id: string;
  clientName: string;
  amount: number;
  status: "active" | "locked";
  cardType: "VIRA" | "MASTEECARD";
  cardNumber: string;
  issuedDate: string;
  dueDate: string; // Expiry Date
  bgType: "orange" | "dark";
}

// بيانات محاكاة أولية مطابقة لنمط الصورة
const initialInvoices: InvoiceCard[] = [
  {
    id: "INV-101",
    clientName: "Alexander Munoz",
    amount: 34938,
    status: "active",
    cardType: "VIRA",
    cardNumber: "3455 4562 7710 3507",
    issuedDate: "Jul 01, 2026",
    dueDate: "02/30",
    bgType: "orange"
  },
  {
    id: "INV-102",
    clientName: "John Carter",
    amount: 12847.5,
    status: "active",
    cardType: "MASTEECARD",
    cardNumber: "5412 7534 8912 3456",
    issuedDate: "Jul 10, 2026",
    dueDate: "05/31",
    bgType: "dark"
  },
  {
    id: "INV-103",
    clientName: "Sarah Johnson",
    amount: 8520,
    status: "locked",
    cardType: "VIRA",
    cardNumber: "4532 1876 5432 9876",
    issuedDate: "Jun 20, 2026",
    dueDate: "08/29",
    bgType: "orange"
  }
];

export default function AdminYourCards() {
  const [invoices, setInvoices] = useState<InvoiceCard[]>(initialInvoices);
  const [selectedCard, setSelectedCard] = useState<InvoiceCard>(initialInvoices[0]);
  
  // حالات النافذة المنبثقة لإصدار بطاقة/فاتورة جديدة
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCardType, setNewCardType] = useState<"VIRA" | "MASTEECARD">("VIRA");
  const [newDueDate, setNewDueDate] = useState("");

  // حساب الإحصائيات المالية الإجمالية مثل الصورة
  const totalBalance = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const activeCount = invoices.filter(inv => inv.status === "active").length;
  const averageBalance = totalBalance / (invoices.length || 1);
  const lockedCount = invoices.filter(inv => inv.status === "locked").length;

  // إضافة بطاقة جديدة
  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !newAmount) return;

    // توليد رقم بطاقة عشوائي للمحاكاة
    const randomCardNumber = Array.from({ length: 4 }, () => Math.floor(1000 + Math.random() * 9000)).join(" ");

    const newInvoice: InvoiceCard = {
      id: `INV-${100 + invoices.length + 1}`,
      clientName: newClientName,
      amount: Number(newAmount),
      status: "active",
      cardType: newCardType,
      cardNumber: randomCardNumber,
      issuedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      dueDate: newDueDate || "12/31",
      bgType: newCardType === "VIRA" ? "orange" : "dark"
    };

    const updated = [newInvoice, ...invoices];
    setInvoices(updated);
    setSelectedCard(newInvoice);

    // تصفير البيانات وإغلاق المودال
    setNewClientName("");
    setNewAmount("");
    setNewDueDate("");
    setIsModalOpen(false);
  };

  // حذف بطاقة
  const handleDeleteInvoice = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // منع تغيير البطاقة المحددة عند الحذف
    if (confirm("Are you sure you want to delete this payment card?")) {
      const filtered = invoices.filter((inv) => inv.id !== id);
      setInvoices(filtered);
      if (selectedCard.id === id && filtered.length > 0) {
        setSelectedCard(filtered[0]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans antialiased selection:bg-orange-500/30">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Your Cards</h1>
          <p className="text-zinc-500 text-xs mt-1">Manage your payment cards and balances</p>
        </div>
        
        {/* زر إضافة بطاقة جديدة - مطابق للون البرتقالي بالصورة */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 h-10 rounded-lg bg-[#ff5722] hover:bg-[#e64a19] text-white text-xs font-bold transition-all duration-200 cursor-pointer self-start sm:self-auto shadow-lg shadow-orange-700/20"
        >
          <Plus size={16} />
          Add New Card
        </button>
      </div>

      {/* الكروت الإحصائية الأربعة العلوية */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        
        {/* Total Balance */}
        <div className="p-5 rounded-xl bg-[#0d0d0f] border border-zinc-900 flex justify-between items-start relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-3">
              <DollarSign size={12} />
              Total Balance
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">${totalBalance.toLocaleString(undefined, {minimumFractionDigits: 1})}</span>
          </div>
          <div className="flex flex-col items-end justify-between h-full min-h-12.5">
            <MoreVertical size={14} className="text-zinc-600" />
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/5 px-1.5 py-0.5 rounded">+12.5%</span>
          </div>
        </div>

        {/* Active Cards */}
        <div className="p-5 rounded-xl bg-[#0d0d0f] border border-zinc-900 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-3">
              <CreditCard size={12} />
              Active Cards
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">{activeCount}/{invoices.length}</span>
          </div>
          <MoreVertical size={14} className="text-zinc-600" />
        </div>

        {/* Average Balance */}
        <div className="p-5 rounded-xl bg-[#0d0d0f] border border-zinc-900 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-3">
              <TrendingUp size={12} />
              Average Balance
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">${averageBalance.toLocaleString(undefined, {maximumFractionDigits: 1})}</span>
          </div>
          <div className="flex flex-col items-end justify-between h-full min-h-12.5">
            <MoreVertical size={14} className="text-zinc-600" />
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/5 px-1.5 py-0.5 rounded">+8.3%</span>
          </div>
        </div>

        {/* Security Status */}
        <div className="p-5 rounded-xl bg-[#0d0d0f] border border-zinc-900 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-3">
              <ShieldCheck size={12} />
              Security Status
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">{lockedCount} Locked</span>
          </div>
          <MoreVertical size={14} className="text-zinc-600" />
        </div>
      </div>

      {/* لوحة التقسيم الثنائي للمحتوى الرئيسي */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* العمود الأيسر: قائمة بطاقات الفواتير */}
        <div className="lg:col-span-2 space-y-4">
          {invoices.map((card) => (
            <div 
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className={`p-6 rounded-2xl bg-[#0d0d0f] border transition-all duration-200 cursor-pointer flex flex-col md:flex-row justify-between gap-6 ${
                selectedCard.id === card.id ? "border-orange-500/40 shadow-xl shadow-orange-500/5" : "border-zinc-900 hover:border-zinc-800"
              }`}
            >
              {/* مجسم البطاقة الائتمانية الأيسر داخل الكرت */}
              <div className={`w-full md:w-64 h-36 rounded-xl p-4 flex flex-col justify-between shrink-0 relative overflow-hidden shadow-2xl ${
                card.bgType === "orange" 
                  ? "bg-linear-to-br from-orange-500 via-orange-600 to-red-600" 
                  : "bg-linear-to-br from-zinc-700 via-zinc-800 to-zinc-900"
              }`}>
                {/* علامات البطاقة المائية الخفيفة */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex justify-between items-start">
                  <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center font-mono font-black text-xs text-white/80">⧰</div>
                  <span className="text-xs font-black italic tracking-wider text-white/90">{card.cardType}</span>
                </div>
                
                <div className="text-base font-mono tracking-widest text-white font-bold my-2">
                  {card.cardNumber}
                </div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[7px] text-white/40 block font-mono uppercase">Card Holder Name</span>
                    <span className="text-[10px] font-bold text-white block truncate max-w-30">{card.clientName}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[7px] text-white/40 block font-mono uppercase">Expiry Date</span>
                    <span className="text-[10px] font-bold text-white block">{card.dueDate}</span>
                  </div>
                  {/* شريحة البطاقة الذهبية الوهمية */}
                  <div className="w-6 h-5 bg-yellow-500/40 rounded-sm border border-yellow-400/30" />
                </div>
              </div>

              {/* البيانات التفصيلية المكتوبة على الجانب الأيمن لكل بطاقة */}
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{card.cardType}</span>
                    <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wide border ${
                      card.status === "active" 
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}>
                      {card.status}
                    </span>
                  </div>
                  <button 
                    onClick={(e) => handleDeleteInvoice(card.id, e)}
                    className="text-zinc-600 hover:text-red-400 p-1 rounded transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 md:mt-0">
                  <div>
                    <span className="text-[9px] text-zinc-500 block uppercase font-medium">Balance</span>
                    <span className="text-sm font-bold text-white">${card.amount.toLocaleString()} EUR</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block uppercase font-medium">Card Number</span>
                    <span className="text-sm font-mono text-zinc-300">•••• {card.cardNumber.slice(-4)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-2 md:mt-0">
                  <div>
                    <span className="text-[9px] text-zinc-500 block uppercase font-medium">Expires</span>
                    <span className="text-xs text-zinc-400">{card.dueDate}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block uppercase font-medium">Card Holder</span>
                    <span className="text-xs text-zinc-400 truncate block">{card.clientName}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* العمود الأيمن: لوحة تفاصيل البطاقة النشطة (Card Details) والعمليات السريعة */}
        <div className="space-y-4">
          
          {/* مقطع تفاصيل البطاقة المحورية */}
          <div className="p-6 rounded-2xl bg-[#0d0d0f] border border-zinc-900">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-white">Card Details</span>
              <CreditCard size={14} className="text-zinc-500" />
            </div>

            {/* حقل العرض الفرعي للرصيد الحالي المستوحى من التخطيط */}
            <div className="p-4 rounded-xl bg-black/40 border border-zinc-900 mb-6">
              <span className="text-[10px] text-zinc-500 block uppercase font-medium">Current Balance</span>
              <p className="text-xl font-bold text-white mt-1">${selectedCard.amount.toLocaleString()} EUR</p>
            </div>

            {/* شبكة القوائم النصية الطولية */}
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center pb-3 border-b border-zinc-900/60">
                <span className="text-zinc-500">Card Type</span>
                <span className="text-white font-medium">{selectedCard.cardType}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-zinc-900/60">
                <span className="text-zinc-500">Card Holder</span>
                <span className="text-white font-medium">{selectedCard.clientName}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-zinc-900/60">
                <span className="text-zinc-500">Card Number</span>
                <div className="flex items-center gap-1.5 font-mono text-zinc-300">
                  •••• •••• •••• {selectedCard.cardNumber.slice(-4)}
                  <Copy size={12} className="text-zinc-600 hover:text-white cursor-pointer" />
                </div>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-zinc-900/60">
                <span className="text-zinc-500">Expiry Date</span>
                <span className="text-white font-medium">{selectedCard.dueDate}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-zinc-900/60">
                <span className="text-zinc-500">Status</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  selectedCard.status === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                }`}>
                  {selectedCard.status}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">Security</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                  selectedCard.status === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                }`}>
                  {selectedCard.status === "active" ? "Unlocked" : "Locked"}
                </span>
              </div>
            </div>
          </div>

          {/* لوحة العمليات السريعة الإضافية (Quick Actions) كمحاكاة للصورة */}
          <div className="p-6 rounded-2xl bg-[#0d0d0f] border border-zinc-900">
            <span className="text-xs font-bold text-white block mb-4">Quick Actions</span>
            
            <div className="space-y-2">
              <button className="w-full h-10 rounded-lg border border-zinc-800 bg-transparent hover:bg-white/5 text-zinc-300 hover:text-white text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Sliders size={13} />
                Set as Default
              </button>
              <button className="w-full h-10 rounded-lg border border-zinc-800 bg-transparent hover:bg-white/5 text-zinc-300 hover:text-white text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer">
                <MapPin size={13} />
                Update Billing Address
              </button>
              <button className="w-full h-10 rounded-lg border border-zinc-800 bg-transparent hover:bg-white/5 text-zinc-300 hover:text-white text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer">
                <RefreshCw size={13} />
                Request New Card
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* نافذة إضافة فاتورة أو بطاقة تمويلية جديدة (Generate Invoice Card Modal) */}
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
                <h3 className="text-lg font-bold text-white">Add New Payment Card</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateInvoice} className="space-y-5">
                {/* اسم العميل / حامل البطاقة */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Card Holder Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexander Munoz"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-orange-500/50 transition-all"
                  />
                </div>

                {/* الرصيد / الميزانية المالية */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Initial Balance (EUR) *</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                    <input
                      type="number"
                      required
                      placeholder="e.g. 25000"
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      className="w-full h-11 pl-9 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-orange-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* نوع البطاقة الافتراضي */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Card Brand Network</label>
                  <select
                    value={newCardType}
                    onChange={(e) => setNewCardType(e.target.value as never)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-zinc-300 text-sm focus:outline-none focus:border-orange-500/50 cursor-pointer"
                  >
                    <option value="VIRA">VIRA Brand (Orange Theme)</option>
                    <option value="MASTEECARD">MASTEECARD Brand (Dark Theme)</option>
                  </select>
                </div>

                {/* تاريخ انتهاء الصلاحية */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Expiry Date</label>
                  <input
                    type="text"
                    placeholder="e.g. 06/31"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-orange-500/50 transition-all"
                  />
                </div>

                {/* أزرار التحكم بالأسفل */}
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
                    className="flex-1 h-11 rounded-xl bg-[#ff5722] hover:bg-[#e64a19] text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Confirm Card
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