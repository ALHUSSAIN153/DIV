"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  Clock, 
  Paperclip, 
  ExternalLink,
  ChevronDown
} from "lucide-react";

// واجهات تعريف البيانات للمشاريع والمهام والملفات
interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface Milestone {
  id: string;
  title: string;
  status: "completed" | "in_progress" | "pending";
  tasks: Task[];
}

interface Deliverable {
  name: string;
  type: string;
  url: string;
}

interface ClientProjectDetail {
  id: string;
  name: string;
  description: string;
  overallProgress: number;
  status: "active" | "completed";
  startDate: string;
  estimatedCompletion: string;
  milestones: Milestone[];
  deliverables?: Deliverable[];
}

// بيانات المحاكاة الافتراضية لمشاريع العميل (Mock Data)
const initialProjectsData: ClientProjectDetail[] = [
  {
    id: "PROJ-701",
    name: "Brand E-Commerce App",
    description: "A complete custom Headless E-commerce solution utilizing Tailwind CSS, React, and a robust Django backend.",
    overallProgress: 75,
    status: "active",
    startDate: "June 1, 2026",
    estimatedCompletion: "August 15, 2026",
    milestones: [
      {
        id: "M1",
        title: "UI/UX & Wireframing",
        status: "completed",
        tasks: [
          { id: "T1", title: "Figma interactive design prototype approval", completed: true },
          { id: "T2", title: "User journey and checkout mapping", completed: true }
        ]
      },
      {
        id: "M2",
        title: "Frontend Development (React/Tailwind)",
        status: "in_progress",
        tasks: [
          { id: "T3", title: "Home, Product Catalog, and Cart views", completed: true },
          { id: "T4", title: "SaaS dashboard dark theme UI implementation", completed: true },
          { id: "T5", title: "Checkout and payment integration layout", completed: false }
        ]
      },
      {
        id: "M3",
        title: "API Integration & Testing",
        status: "pending",
        tasks: [
          { id: "T6", title: "Connecting Django backend REST endpoints", completed: false },
          { id: "T7", title: "Testing cart state and high load checkout simulation", completed: false }
        ]
      }
    ],
    deliverables: [
      { name: "Figma Design System", type: "Design", url: "#" },
      { name: "Staging URL Draft (V1)", type: "Prototype", url: "#" }
    ]
  },
  {
    id: "PROJ-502",
    name: "Corporate Portal Revamp",
    description: "Modernizing the corporate landing presence with rich animations, dark mode capabilities, and fast static loading.",
    overallProgress: 100,
    status: "completed",
    startDate: "May 10, 2026",
    estimatedCompletion: "July 10, 2026",
    milestones: [
      {
        id: "M1-C",
        title: "Asset gathering and design setup",
        status: "completed",
        tasks: [
          { id: "T-C1", title: "High resolution graphic elements assembly", completed: true },
          { id: "T-C2", title: "Layout structural review and approval", completed: true }
        ]
      },
      {
        id: "M2-C",
        title: "Production and Hosting Deployment",
        status: "completed",
        tasks: [
          { id: "T-C3", title: "Static site build and asset compression", completed: true },
          { id: "T-C4", title: "Domain redirection and SSL configuration", completed: true }
        ]
      }
    ],
    deliverables: [
      { name: "Production Portal Live Link", type: "Web App", url: "#" },
      { name: "Final Source Code Package (ZIP)", type: "Codebase", url: "#" }
    ]
  }
];

export default function ClientProjects() {
  const [projects] = useState<ClientProjectDetail[]>(initialProjectsData);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [expandedProject, setExpandedProject] = useState<string | null>("PROJ-701"); // الافتراضي مفتوح

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    return p.status === filter;
  });

  const toggleExpand = (id: string) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            My Projects
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Dive into specific milestones, track individual task progress, and access final deliverables.
          </p>
        </div>

        {/* أزرار الفلترة السريعة (Tabs) */}
        <div className="flex bg-[#0c0c0e] p-1 rounded-xl border border-white/5 self-start md:self-center">
          {(["all", "active", "completed"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all capitalize cursor-pointer ${
                filter === type
                  ? "bg-white text-black shadow-lg"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* قائمة المشاريع */}
      <div className="space-y-6 max-w-5xl">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProject === project.id;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-[#0c0c0e] border border-white/5 overflow-hidden"
              >
                {/* الجزء العلوي القابل للنقر لتمديد أو إغلاق تفاصيل المشروع */}
                <div 
                  onClick={() => toggleExpand(project.id)}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-zinc-900/10 transition-all select-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-extrabold text-white">{project.name}</h2>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider border ${
                        project.status === "completed" 
                          ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/10" 
                          : "bg-indigo-500/5 text-indigo-400 border-indigo-500/10"
                      }`}>
                        {project.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 max-w-xl line-clamp-1">{project.description}</p>
                  </div>

                  {/* معلومات التقدم ومؤشر السهم */}
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <span className="text-xs text-zinc-500 block">Progress</span>
                      <span className="text-sm font-black text-white">{project.overallProgress}%</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-center text-zinc-400">
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* تفاصيل المشروع الموسعة */}
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-white/5 bg-[#08080a] p-6 space-y-8"
                  >
                    {/* معلومات سريعة عن المشروع */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-white/5">
                      <div>
                        <span className="text-[10px] text-zinc-500 block uppercase font-bold tracking-wider">Start Date</span>
                        <span className="text-xs text-white font-semibold">{project.startDate}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 block uppercase font-bold tracking-wider">Target Delivery</span>
                        <span className="text-xs text-white font-semibold">{project.estimatedCompletion}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 block uppercase font-bold tracking-wider">Total Milestones</span>
                        <span className="text-xs text-white font-semibold">{project.milestones.length} Phases</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 block uppercase font-bold tracking-wider">Estimated Progress</span>
                        <span className="text-xs text-indigo-400 font-bold">{project.overallProgress}% Complete</span>
                      </div>
                    </div>

                    {/* المحاور الرئيسية (Milestones) وقائمة المهام */}
                    <div className="space-y-6">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Project Timeline & Milestones</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {project.milestones.map((milestone) => (
                          <div 
                            key={milestone.id}
                            className="p-5 rounded-xl bg-[#0c0c0e] border border-white/5 space-y-4"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono font-bold text-zinc-600 uppercase">{milestone.id}</span>
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                                milestone.status === "completed"
                                  ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/10"
                                  : milestone.status === "in_progress"
                                  ? "bg-indigo-500/5 text-indigo-400 border-indigo-500/10 animate-pulse"
                                  : "bg-zinc-900 text-zinc-500 border-zinc-800"
                              }`}>
                                {milestone.status.replace("_", " ").toUpperCase()}
                              </span>
                            </div>

                            <h4 className="text-sm font-bold text-white leading-snug">{milestone.title}</h4>

                            {/* قائمة المهام الفرعية */}
                            <ul className="space-y-2.5 pt-2 border-t border-zinc-950">
                              {milestone.tasks.map((task) => (
                                <li key={task.id} className="flex items-start gap-2 text-xs">
                                  {task.completed ? (
                                    <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                                  ) : (
                                    <Clock size={14} className="text-zinc-600 mt-0.5 shrink-0" />
                                  )}
                                  <span className={task.completed ? "text-zinc-500 line-through" : "text-zinc-300"}>
                                    {task.title}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* المخرجات الحالية للتنزيل (Deliverables) */}
                    {project.deliverables && project.deliverables.length > 0 && (
                      <div className="pt-6 border-t border-white/5 space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Project Deliverables & Deliveries</h3>
                        <div className="flex flex-wrap gap-4">
                          {project.deliverables.map((del, idx) => (
                            <a
                              key={idx}
                              href={del.url}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-950 border border-white/5 hover:border-zinc-800 transition-all text-xs text-zinc-300 group"
                            >
                              <Paperclip size={14} className="text-zinc-500 group-hover:text-white transition-colors" />
                              <div>
                                <span className="block text-white font-bold">{del.name}</span>
                                <span className="text-[10px] text-zinc-600 font-mono">{del.type}</span>
                              </div>
                              <ExternalLink size={12} className="text-zinc-600 ml-2 group-hover:text-white transition-colors" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="py-20 text-center text-zinc-600 text-sm bg-[#0c0c0e] border border-white/5 rounded-2xl">
            No projects found for the selected state.
          </div>
        )}
      </div>

    </div>
  );
}