"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  Search, 
  Mail, 
  Briefcase, 
  DollarSign, 
  X, 
  Trash2, 
  Filter,
  UserPlus
} from "lucide-react";

// واجهة تعريف العميل (TypeScript Interface)
interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  projectsCount: number;
  totalBilled: string;
  status: "active" | "inactive";
  joinedDate: string;
}

// بيانات محاكاة أولية للعملاء (Mock Data)
const initialClients: Client[] = [
  {
    id: "CLI-001",
    name: "Ahmad Al-Otaibi",
    company: "Otaibi Tech Solutions",
    email: "ahmad@otaibi.com",
    projectsCount: 3,
    totalBilled: "$4,500",
    status: "active",
    joinedDate: "Jan 12, 2026"
  },
  {
    id: "CLI-002",
    name: "Sami Mansour",
    company: "Mansour Creative Studio",
    email: "sami@mansour.design",
    projectsCount: 1,
    totalBilled: "$850",
    status: "active",
    joinedDate: "Mar 05, 2026"
  },
  {
    id: "CLI-003",
    name: "Omar Al-Ghamdi",
    company: "Al-Ghamdi Logistics",
    email: "omar@ghamdi-log.com",
    projectsCount: 4,
    totalBilled: "$12,800",
    status: "active",
    joinedDate: "Nov 20, 2025"
  },
  {
    id: "CLI-004",
    name: "Fatima Khalid",
    company: "FK Marketing Corp",
    email: "fatima@fkmarketing.com",
    projectsCount: 2,
    totalBilled: "$1,350",
    status: "inactive",
    joinedDate: "Feb 18, 2026"
  }
];

export default function AdminClients() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  
  // حالات النافذة المنبثقة (Modal States)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [newClientCompany, setNewClientCompany] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");

  // فلترة العملاء بناءً على البحث وحالة الفلتر
  const filteredClients = clients.filter((client) => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      client.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
      client.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === "all" ? true : client.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // إضافة عميل جديد (محاكاة)
  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !newClientEmail) return;

    const newClient: Client = {
      id: `CLI-00${clients.length + 1}`,
      name: newClientName,
      company: newClientCompany || "Freelance / Individual",
      email: newClientEmail,
      projectsCount: 0,
      totalBilled: "$0",
      status: "active",
      joinedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    };

    setClients([newClient, ...clients]);
    
    // تصفير الحقول وإغلاق النافذة
    setNewClientName("");
    setNewClientCompany("");
    setNewClientEmail("");
    setIsModalOpen(false);
  };

  // حذف عميل (محاكاة)
  const handleDeleteClient = (id: string) => {
    if (confirm("Are you sure you want to delete this client?")) {
      setClients(clients.filter(client => client.id !== id));
    }
  };

  // تغيير حالة العميل (نشط / غير نشط)
  const toggleClientStatus = (id: string) => {
    setClients(clients.map(client => {
      if (client.id === id) {
        return {
          ...client,
          status: client.status === "active" ? "inactive" : "active"
        };
      }
      return client;
    }));
  };

  return (
    <div className="min-h-screen  text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Clients Management
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            View, search, and onboard your active and inactive clients.
          </p>
        </div>
        
        {/* زر إضافة عميل جديد */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all duration-200 cursor-pointer self-start md:self-auto"
        >
          <UserPlus size={16} />
          Add New Client
        </button>
      </div>

      {/* شريط البحث والفلترة (Search & Filters) */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full">
        {/* حقل البحث */}
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Search by name, company, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all duration-200"
          />
        </div>

        {/* فلترة الحالة */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <Filter size={16} className="text-zinc-500 hidden sm:block" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as never)}
            className="w-full sm:w-44 h-11 px-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-zinc-300 text-sm focus:outline-none focus:border-indigo-500/50 cursor-pointer"
          >
            <option value="all">All Clients</option>
            <option value="active">Active Status</option>
            <option value="inactive">Inactive Status</option>
          </select>
        </div>
      </div>

      {/* شبكة عرض العملاء (Clients Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredClients.map((client) => (
            <motion.div
              key={client.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 hover:border-white/10 shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* تفاصيل الهوية */}
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-600 font-bold tracking-wider uppercase block mb-1">
                      {client.id}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {client.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-medium">{client.company}</p>
                  </div>

                  {/* شارة الحالة التفاعلية */}
                  <button 
                    onClick={() => toggleClientStatus(client.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all duration-200 ${
                      client.status === "active"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                        : "bg-zinc-800/50 text-zinc-500 border-zinc-700/50 hover:bg-zinc-800"
                    }`}
                    title="Click to toggle status"
                  >
                    {client.status === "active" ? "Active" : "Inactive"}
                  </button>
                </div>

                {/* بريد العميل */}
                <div className="flex items-center gap-2 text-zinc-500 text-xs mb-6">
                  <Mail size={14} />
                  <span className="truncate">{client.email}</span>
                </div>

                {/* إحصائيات سريعة للعميل */}
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-zinc-900 mb-6">
                  <div>
                    <div className="flex items-center gap-1 text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1">
                      <Briefcase size={12} />
                      Projects
                    </div>
                    <span className="text-sm font-bold text-white">{client.projectsCount} Active</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1">
                      <DollarSign size={12} />
                      Total Billed
                    </div>
                    <span className="text-sm font-bold text-white">{client.totalBilled}</span>
                  </div>
                </div>
              </div>

              {/* أزرار التحكم بأسفل الكارت */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] text-zinc-600">Joined {client.joinedDate}</span>
                
                <button
                  onClick={() => handleDeleteClient(client.id)}
                  className="p-2 rounded-xl bg-red-500/5 hover:bg-red-500/15 border border-red-500/10 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                  title="Delete Client"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* رسالة حالة عدم وجود نتائج للبحث */}
        {filteredClients.length === 0 && (
          <div className="col-span-full py-12 text-center bg-[#0c0c0e] rounded-2xl border border-zinc-900">
            <Users size={40} className="mx-auto text-zinc-700 mb-3" />
            <p className="text-zinc-400 font-semibold text-sm">No clients found</p>
            <p className="text-zinc-600 text-xs mt-1">Try rewriting your query or adding a new client.</p>
          </div>
        )}
      </div>

      {/* نافذة إضافة عميل جديد (Add Client Modal) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            {/* الخلفية لإغلاق النافذة عند الضغط خارجها */}
            <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative z-10 w-full max-w-md bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Add New Client</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddClient} className="space-y-5">
                {/* اسم العميل */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Client Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Khalid Al-Faisal"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* اسم الشركة */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Company Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Faisal Corp"
                    value={newClientCompany}
                    onChange={(e) => setNewClientCompany(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* البريد الإلكتروني */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="khalid@faisal.com"
                    value={newClientEmail}
                    onChange={(e) => setNewClientEmail(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* أزرار الحفظ والإلغاء */}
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
                    Save Client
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