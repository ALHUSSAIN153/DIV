"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FolderKanban, 
  Search, 
  Plus, 
  Trash2, 
  ExternalLink, 
  Computer, 
  Tag, 
  X, 
  Layers, 
  Link,
  Code
} from "lucide-react";

// واجهة تعريف المشروع (TypeScript Interface)
interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
}

// بيانات محاكاة أولية للمشاريع (Mock Data)
const initialProjects: Project[] = [
  {
    id: "PROJ-01",
    title: "SaaS Analytics Dashboard",
    description: "Real-time user behavior analytics platform built for modern product teams.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    githubUrl: "github.com/user/analytics",
    liveUrl: "analytics.io",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROJ-02",
    title: "E-Commerce Engine",
    description: "A high-performance headless commerce API and beautiful modern storefront.",
    tags: ["Python", "Django", "React"],
    githubUrl: "github.com/user/shop",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "PROJ-03",
    title: "AI Prompt Manager",
    description: "Desktop and web workspace to organize, optimize, and share generative AI prompts.",
    tags: ["React", "Tailwind CSS"],
    liveUrl: "promptly.dev",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  }
];

export default function AdminPortfolio() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("All");

  // حالات النافذة المنبثقة لإضافة مشروع جديد
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newTagsStr, setNewTagsStr] = useState(""); // مفصولة بفاصلة
  const [newGithub, setNewGithub] = useState("");
  const [newLive, setNewLive] = useState("");

  // استخراج كافة الوسوم الفريدة المتوفرة في المشاريع للفلترة
  const allTags = ["All", ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  // تصفية المشاريع بناءً على البحث والوسم المختار
  const filteredProjects = projects.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === "All" ? true : proj.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  // إضافة مشروع جديد (محاكاة)
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    // تحويل النص المدخل إلى مصفوفة وسوم تنظيف الفراغات
    const tagsArray = newTagsStr
      ? newTagsStr.split(",").map(t => t.trim()).filter(t => t.length > 0)
      : ["React"];

    const newProject: Project = {
      id: `PROJ-${String(projects.length + 1).padStart(2, "0")}`,
      title: newTitle,
      description: newDesc,
      tags: tagsArray,
      githubUrl: newGithub || undefined,
      liveUrl: newLive || undefined,
      imageUrl: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80" // صورة افتراضية برمجية
    };

    setProjects([newProject, ...projects]);

    // إعادة تعيين المدخلات وإغلاق النافذة
    setNewTitle("");
    setNewDesc("");
    setNewTagsStr("");
    setNewGithub("");
    setNewLive("");
    setIsModalOpen(false);
  };

  // حذف مشروع (محاكاة)
  const handleDeleteProject = (id: string) => {
    if (confirm("Are you sure you want to remove this project from your portfolio?")) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Manage Portfolio
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Showcase your best engineering work, add new projects, and update deployment links.
          </p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all duration-200 cursor-pointer self-start md:self-auto shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
        >
          <Plus size={16} />
          Add Project
        </button>
      </div>

      {/* شريط البحث والتحكم والوسوم الفلترية */}
      <div className="space-y-4 mb-8">
        <div className="relative w-full max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Search projects by title or tech stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-[#0c0c0e] border border-zinc-800/80 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
          />
        </div>

        {/* أزرار تصفية الوسوم الذكية */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Layers size={14} className="text-zinc-500 mr-1 shrink-0" />
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${
                selectedTag === tag
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-zinc-400 border-zinc-900 hover:text-white hover:border-zinc-800"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* شبكة عرض المشاريع (Projects Cards Grid) */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="group rounded-2xl bg-[#0c0c0e] border border-white/5 overflow-hidden flex flex-col justify-between shadow-xl relative"
            >
              {/* صورة المشروع */}
              <div className="h-44 w-full overflow-hidden bg-zinc-900 relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/5 text-[10px] font-mono font-bold px-2 py-0.5 rounded text-zinc-400">
                  {project.id}
                </div>
              </div>

              {/* تفاصيل المشروع */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* شارات التقنيات والوسوم */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 bg-white/2 border border-zinc-900 px-2 py-0.5 rounded-md"
                      >
                        <Tag size={8} className="text-zinc-600" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* الروابط الإجرائية وأزرار الحذف */}
                  <div className="flex items-center justify-between pt-3 border-t border-zinc-900/60">
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a 
                          href={`https://${project.githubUrl}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-zinc-500 hover:text-white transition-colors"
                          title="View Repository"
                        >
                          <Computer size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={`https://${project.liveUrl}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-zinc-500 hover:text-indigo-400 transition-colors flex items-center gap-0.5 text-xs font-semibold"
                          title="Live Demo"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-2 rounded-lg bg-red-500/5 hover:bg-red-500/15 border border-red-500/10 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* شاشة حالة عدم وجود مشاريع */}
      {filteredProjects.length === 0 && (
        <div className="py-20 text-center text-zinc-500 text-sm bg-[#0c0c0e] border border-white/5 rounded-2xl mt-6">
          <FolderKanban size={40} className="mx-auto text-zinc-700 mb-2" />
          No projects found matching the criteria.
        </div>
      )}

      {/* نافذة إضافة مشروع جديد (Add Project Modal) */}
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
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Code size={20} className="text-indigo-400" />
                  Add New Project
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4">
                {/* اسم المشروع */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI Content Writer"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* الوصف */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Description *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Short detailed summary of what the system achieves..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full p-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                  />
                </div>

                {/* الوسوم والتقنيات */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Tech Stack Tags (Comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. React, Python, Django, Tailwind CSS"
                    value={newTagsStr}
                    onChange={(e) => setNewTagsStr(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* رابط ريبو جيت هاب */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">GitHub URL (Optional)</label>
                  <div className="relative">
                    <Link className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
                    <input
                      type="text"
                      placeholder="github.com/username/project"
                      value={newGithub}
                      onChange={(e) => setNewGithub(e.target.value)}
                      className="w-full h-11 pl-9 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* رابط المعاينة الحية */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Live Demo Link (Optional)</label>
                  <div className="relative">
                    <Link className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
                    <input
                      type="text"
                      placeholder="myproject.com"
                      value={newLive}
                      onChange={(e) => setNewLive(e.target.value)}
                      className="w-full h-11 pl-9 pr-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* التحكم بالإرسال */}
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
                    Publish Project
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