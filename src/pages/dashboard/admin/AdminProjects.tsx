"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Briefcase, 
  Search, 
  Plus, 
  Calendar, 
  DollarSign, 
  X, 
  Trash2, 
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";

// واجهة تعريف المشروع (TypeScript Interface)
interface Project {
  id: string;
  title: string;
  clientName: string;
  progress: number; // النسبة المئوية من 0 إلى 100
  budget: string;
  status: "in_progress" | "completed" | "on_hold";
  dueDate: string;
}

// بيانات محاكاة أولية للمشاريع (Mock Data)
const initialProjects: Project[] = [
  {
    id: "PRJ-301",
    title: "E-Commerce Web Application",
    clientName: "Ahmad Al-Otaibi",
    progress: 75,
    budget: "$4,500",
    status: "in_progress",
    dueDate: "Aug 20, 2026"
  },
  {
    id: "PRJ-302",
    title: "Brand Identity Design",
    clientName: "Sami Mansour",
    progress: 100,
    budget: "$850",
    status: "completed",
    dueDate: "Jul 10, 2026"
  },
  {
    id: "PRJ-303",
    title: "Logistics SaaS Dashboard",
    clientName: "Omar Al-Ghamdi",
    progress: 40,
    budget: "$12,800",
    status: "in_progress",
    dueDate: "Oct 15, 2026"
  },
  {
    id: "PRJ-304",
    title: "SEO Campaign & Marketing",
    clientName: "Fatima Khalid",
    progress: 100,
    budget: "$1,350",
    status: "completed",
    dueDate: "Sep 05, 2026"
  },
  {
    id: "PRJ-305",
    title: "SEO Campaign & Marketing",
    clientName: "Fatima Khalid",
    progress: 85,
    budget: "$1,500",
    status: "in_progress",
    dueDate: "Sep 05, 2026"
  },
  {
    id: "PRJ-306",
    title: "SEO Campaign & Marketing",
    clientName: "Fatima Khalid",
    progress: 15,
    budget: "$3,350",
    status: "on_hold",
    dueDate: "Sep 05, 2026"
  },
  {
    id: "PRJ-307",
    title: "SEO Campaign & Marketing",
    clientName: "Fatima Khalid",
    progress: 25,
    budget: "$2,350",
    status: "on_hold",
    dueDate: "Sep 05, 2026"
  },
];

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "in_progress" | "completed" | "on_hold">("all");

  // حالات نافذة إضافة مشروع جديد (Create Modal States)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newClient, setNewClient] = useState("");
  const [newBudget, setNewBudget] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [newProgress, setNewProgress] = useState<number>(0);

  // حالات نافذة المنظور / تفاصيل المشروع (View Details Modal States)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // إعدادات الصفحات وعلاج المتغيرات الناقصة
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  // تصفية وفلترة المشاريع
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      project.clientName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = 
      statusFilter === "all" ? true : project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // حسابات الحوزة والصفحات بصورة ديناميكية
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);

  // إضافة مشروع جديد
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newClient) return;

    const newProject: Project = {
      id: `PRJ-${300 + projects.length + 1}`,
      title: newTitle,
      clientName: newClient,
      progress: Number(newProgress) || 0,
      budget: newBudget ? `$${newBudget}` : "$0",
      status: "in_progress",
      dueDate: newDueDate || "No limit"
    };

    setProjects([newProject, ...projects]);

    // تصفير البيانات وإغلاق المودال
    setNewTitle("");
    setNewClient("");
    setNewBudget("");
    setNewDueDate("");
    setNewProgress(0);
    setIsCreateModalOpen(false);
  };

  // حذف مشروع
  const handleDeleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  // تغيير حالة المشروع بصورة دورية
  const cycleProjectStatus = (id: string) => {
    setProjects(
      projects.map((p) => {
        if (p.id === id) {
          let nextStatus: "in_progress" | "completed" | "on_hold";
          if (p.status === "in_progress") nextStatus = "completed";
          else if (p.status === "completed") nextStatus = "on_hold";
          else nextStatus = "in_progress";

          return { 
            ...p, 
            status: nextStatus,
            progress: nextStatus === "completed" ? 100 : p.progress 
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white font-sans flex flex-col">
      
        {/* هيدر الصفحة (Header) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Projects Tracker
            </h1>
            <p className="text-zinc-500 text-sm mt-1">
              Monitor progress, update milestones, and manage project lifecycles.
            </p>
          </div>
          
          {/* زر إضافة مشروع جديد */}
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all duration-200 cursor-pointer self-start md:self-auto"
          >
            <Plus size={16} />
            Create New Project
          </button>
        </div>

        {/* البحث وأدوات الفلترة */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full">
          {/* شريط البحث */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Search projects or clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all duration-200"
            />
          </div>

          {/* فلترة المشاريع بناءً على الحالة */}
          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <Filter size={16} className="text-zinc-500 hidden sm:block" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as never)}
              className="w-full sm:w-44 h-11 px-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-zinc-300 text-sm focus:outline-none focus:border-indigo-500/50 cursor-pointer"
            >
              <option value="all">All Projects</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="on_hold">On Hold</option>
            </select>
          </div>
        </div>

        {/* شبكة المشاريع (Projects Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {currentProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative p-6 rounded-2xl bg-[#0c0c0e] border border-white/5 hover:border-white/10 shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* تدرج متوهج خفيف في الزاوية العلوية لكل كرت حسب حالته */}
                <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-40 transition-opacity group-hover:opacity-60 ${
                  project.status === "completed" ? "bg-emerald-500/10" : project.status === "on_hold" ? "bg-amber-500/10" : "bg-indigo-500/10"
                }`} />

                <div>
                  {/* الجزء العلوي (رقم المشروع، الاسم، زر تغيير الحالة) */}
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-600 font-bold tracking-wider uppercase block mb-1">
                        {project.id}
                      </span>
                      <h3 className="text-lg font-bold text-white leading-snug group-hover:text-indigo-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">Client: <span className="font-semibold text-zinc-300">{project.clientName}</span></p>
                    </div>

                    {/* شارة الحالة القابلة للضغط لتسهيل التحديث */}
                    <button
                      onClick={() => cycleProjectStatus(project.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all duration-200 cursor-pointer ${
                        project.status === "completed"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                          : project.status === "on_hold"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                          : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20"
                      }`}
                      title="Click to cycle status"
                    >
                      {project.status === "completed" && "Completed"}
                      {project.status === "on_hold" && "On Hold"}
                      {project.status === "in_progress" && "In Progress"}
                    </button>
                  </div>

                  {/* قسم نسبة التقدم بصرياً */}
                  <div className="my-6 relative z-10">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-zinc-500 font-semibold uppercase tracking-wider text-[10px]">Completion Progress</span>
                      <span className="text-white font-bold">{project.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-900/80 overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${project.progress}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-full rounded-full ${
                          project.status === "completed"
                            ? "bg-linear-to-r from-emerald-500 to-teal-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                            : project.status === "on_hold"
                            ? "bg-linear-to-r from-amber-500 to-orange-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                            : "bg-linear-to-r from-indigo-600 to-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                        }`}
                      />
                    </div>
                  </div>

                  {/* الميزانية والـ Due Date */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-zinc-900 mb-6 relative z-10">
                    <div>
                      <div className="flex items-center gap-1 text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1">
                        <DollarSign size={12} />
                        Budget
                      </div>
                      <span className="text-sm font-bold text-white">{project.budget}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-zinc-500 text-[10px] uppercase font-bold tracking-wider mb-1">
                        <Calendar size={12} />
                        Due Date
                      </div>
                      <span className="text-sm font-bold text-zinc-300">{project.dueDate}</span>
                    </div>
                  </div>
                </div>

                {/* أزرار التحكم بالأسفل */}
                <div className="flex items-center justify-between pt-2 relative z-10">
                  <span className="text-[10px] text-zinc-600">Admin Platform Control</span>
                  
                  <div className="flex items-center gap-2">
                    {/* زر المنظور (العرض المفسر) */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-zinc-400 hover:text-white transition-all cursor-pointer"
                      title="View Perspective / Details"
                    >
                      <Eye size={15} />
                    </button>

                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-2 rounded-xl bg-red-500/5 hover:bg-red-500/15 border border-red-500/10 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* رسالة حالة عدم وجود نتائج للبحث */}
          {filteredProjects.length === 0 && (
            <div className="col-span-full py-12 text-center bg-[#0c0c0e] rounded-2xl border border-zinc-900">
              <Briefcase size={40} className="mx-auto text-zinc-700 mb-3" />
              <p className="text-zinc-400 font-semibold text-sm">No projects found</p>
              <p className="text-zinc-600 text-xs mt-1">Try adjusting your filters or adding a new project.</p>
            </div>
          )}
        </div>

        {/* أزرار التحكم والترقيم الديناميكي للصفحات */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-zinc-900 pt-6 my-8">
            <p className="text-[11px] text-zinc-500">
              Showing <span className="font-bold text-zinc-300">{indexOfFirstProject + 1}</span> to <span className="font-bold text-zinc-300">{Math.min(indexOfLastProject, filteredProjects.length)}</span> of <span className="font-bold text-zinc-300">{filteredProjects.length}</span> projects
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-40 disabled:hover:text-zinc-400 disabled:cursor-not-allowed cursor-pointer transition-all"
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    currentPage === idx + 1 
                      ? "bg-white text-black font-extrabold" 
                      : "bg-transparent border border-transparent text-zinc-500 hover:text-white hover:border-zinc-800"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-40 disabled:hover:text-zinc-400 disabled:cursor-not-allowed cursor-pointer transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      

      {/* نافذة إضافة مشروع جديد (Create Project Modal) */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setIsCreateModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative z-10 w-full max-w-md bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Create New Project</h3>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddProject} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. React Mobile Application"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Client Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmad Al-Otaibi"
                    value={newClient}
                    onChange={(e) => setNewClient(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Budget ($)</label>
                    <input
                      type="number"
                      placeholder="e.g. 5000"
                      value={newBudget}
                      onChange={(e) => setNewBudget(e.target.value)}
                      className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Initial Progress (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="e.g. 10"
                      value={newProgress || ""}
                      onChange={(e) => setNewProgress(Number(e.target.value))}
                      className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Due Date</label>
                  <input
                    type="text"
                    placeholder="e.g. Aug 30, 2026"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="flex-1 h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold tracking-wide transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-11 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all cursor-pointer"
                  >
                    Create Project
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* نافذة المنظور / تفاصيل المشروع المنبثقة (Project Perspective Modal) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setSelectedProject(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-lg bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden"
            >
              {/* توهج خلفي جمالي داخل نافذة العرض */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6 relative z-10">
                <div>
                  <span className="text-xs font-mono text-indigo-400 font-semibold">{selectedProject.id}</span>
                  <h3 className="text-xl font-bold text-white mt-1">Project Perspective</h3>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="text-zinc-500 hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* محتوى بيانات المنظور */}
              <div className="space-y-6 relative z-10">
                <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1">Project Name</h4>
                  <p className="text-base font-bold text-white">{selectedProject.title}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                    <h4 className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1">Client Name</h4>
                    <p className="text-sm font-semibold text-zinc-200">{selectedProject.clientName}</p>
                  </div>
                  <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                    <h4 className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1">Current Status</h4>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border mt-1 ${
                      selectedProject.status === "completed" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                      selectedProject.status === "on_hold" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                    }`}>
                      {selectedProject.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Progress Perspective</h4>
                    <span className="text-xs font-bold text-white">{selectedProject.progress}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-zinc-900/80 overflow-hidden border border-white/5">
                    <div 
                      style={{ width: `${selectedProject.progress}%` }} 
                      className={`h-full rounded-full ${
                        selectedProject.status === "completed" ? "bg-linear-to-r from-emerald-500 to-teal-400" :
                        selectedProject.status === "on_hold" ? "bg-linear-to-r from-amber-500 to-orange-400" :
                        "bg-linear-to-r from-indigo-600 to-indigo-400"
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/30 p-4 rounded-xl border border-white/5 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><DollarSign size={18} /></div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Allocated Budget</h4>
                      <p className="text-sm font-bold text-white mt-0.5">{selectedProject.budget}</p>
                    </div>
                  </div>
                  <div className="bg-black/30 p-4 rounded-xl border border-white/5 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400"><Calendar size={18} /></div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Target Deadline</h4>
                      <p className="text-sm font-bold text-zinc-300 mt-0.5">{selectedProject.dueDate}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-900 flex justify-end relative z-10">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 h-10 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-semibold hover:text-white transition-all cursor-pointer"
                >
                  Close Perspective
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}