"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckSquare, 
  Plus, 
  Calendar, 
  X, 
  Trash2, 
  ArrowRight, 
  ArrowLeft,
} from "lucide-react";

// واجهة تعريف المهمة (TypeScript Interface)
interface Task {
  id: string;
  title: string;
  projectTitle: string;
  priority: "high" | "medium" | "low";
  status: "todo" | "in_progress" | "completed";
  dueDate: string;
}

// بيانات محاكاة أولية للمهام (Mock Data)
const initialTasks: Task[] = [
  {
    id: "TSK-401",
    title: "Design user database schema",
    projectTitle: "Logistics SaaS Dashboard",
    priority: "high",
    status: "todo",
    dueDate: "Jul 22, 2026"
  },
  {
    id: "TSK-402",
    title: "Configure Stripe webhook integration",
    projectTitle: "E-Commerce Web Application",
    priority: "high",
    status: "in_progress",
    dueDate: "Jul 18, 2026"
  },
  {
    id: "TSK-403",
    title: "Refactor portfolio navigation structure",
    projectTitle: "Brand Identity Design",
    priority: "medium",
    status: "completed",
    dueDate: "Jul 12, 2026"
  },
  {
    id: "TSK-404",
    title: "Write API documentation endpoints",
    projectTitle: "Logistics SaaS Dashboard",
    priority: "low",
    status: "todo",
    dueDate: "Jul 30, 2026"
  }
];

export default function AdminTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  
  // حالات النافذة المنبثقة لإضافة مهمة
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newProject, setNewProject] = useState("");
  const [newPriority, setNewPriority] = useState<"high" | "medium" | "low">("medium");
  const [newDueDate, setNewDueDate] = useState("");

  // تحريك المهمة إلى العمود التالي أو السابق
  const moveTask = (id: string, direction: "next" | "prev") => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        let nextStatus = task.status;
        if (direction === "next") {
          if (task.status === "todo") nextStatus = "in_progress";
          else if (task.status === "in_progress") nextStatus = "completed";
        } else {
          if (task.status === "completed") nextStatus = "in_progress";
          else if (task.status === "in_progress") nextStatus = "todo";
        }
        return { ...task, status: nextStatus };
      }
      return task;
    }));
  };

  // حذف المهمة نهائياً
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // إضافة مهمة جديدة
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newProject) return;

    const newTask: Task = {
      id: `TSK-40${tasks.length + 1}`,
      title: newTitle,
      projectTitle: newProject,
      priority: newPriority,
      status: "todo",
      dueDate: newDueDate || "No date"
    };

    setTasks([...tasks, newTask]);

    // تصفير المودال
    setNewTitle("");
    setNewProject("");
    setNewPriority("medium");
    setNewDueDate("");
    setIsModalOpen(false);
  };

  // فرز المهام حسب حالات الكانبان
  const todoTasks = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "in_progress");
  const completedTasks = tasks.filter(t => t.status === "completed");

  // تابع مساعد لعرض ألوان الأولوية
  const getPriorityStyles = (p: "high" | "medium" | "low") => {
    switch (p) {
      case "high":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "low":
        return "bg-zinc-800 text-zinc-400 border-zinc-700/50";
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-8 font-sans">
      
      {/* رأس الصفحة (Header) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Task Board
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Manage development cycles and organize priorities on your Kanban board.
          </p>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 h-10 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold transition-all duration-200 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          Add New Task
        </button>
      </div>

      {/* أعمدة لوحة الكانبان (Kanban Board Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* عمود To Do */}
        <div className="bg-[#0c0c0e]/40 border border-white/5 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">To Do</h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-500 font-mono text-[10px] font-bold">
              {todoTasks.length}
            </span>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {todoTasks.map(task => (
                <TaskCard key={task.id} task={task} onMove={moveTask} onDelete={handleDeleteTask} styles={getPriorityStyles} />
              ))}
              {todoTasks.length === 0 && <EmptyColumnState />}
            </AnimatePresence>
          </div>
        </div>

        {/* عمود In Progress */}
        <div className="bg-[#0c0c0e]/40 border border-white/5 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">In Progress</h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-500 font-mono text-[10px] font-bold">
              {inProgressTasks.length}
            </span>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {inProgressTasks.map(task => (
                <TaskCard key={task.id} task={task} onMove={moveTask} onDelete={handleDeleteTask} styles={getPriorityStyles} />
              ))}
              {inProgressTasks.length === 0 && <EmptyColumnState />}
            </AnimatePresence>
          </div>
        </div>

        {/* عمود Completed */}
        <div className="bg-[#0c0c0e]/40 border border-white/5 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">Completed</h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-500 font-mono text-[10px] font-bold">
              {completedTasks.length}
            </span>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {completedTasks.map(task => (
                <TaskCard key={task.id} task={task} onMove={moveTask} onDelete={handleDeleteTask} styles={getPriorityStyles} />
              ))}
              {completedTasks.length === 0 && <EmptyColumnState />}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* نافذة إضافة مهمة جديدة (Create Task Modal) */}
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
                <h3 className="text-xl font-bold text-white">Create New Task</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddTask} className="space-y-5">
                {/* عنوان المهمة */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Task Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Integrate landing page animations"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* المشروع المرتبط */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Associated Project *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. E-Commerce Web Application"
                    value={newProject}
                    onChange={(e) => setNewProject(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* الأولوية */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Priority</label>
                    <select
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value as never)}
                      className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-zinc-300 text-sm focus:outline-none focus:border-indigo-500/50 cursor-pointer"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  {/* تاريخ التسليم */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">Due Date</label>
                    <input
                      type="text"
                      placeholder="e.g. Jul 28, 2026"
                      value={newDueDate}
                      onChange={(e) => setNewDueDate(e.target.value)}
                      className="w-full h-11 px-4 rounded-xl bg-black/40 border border-zinc-800 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* أزرار الإجراءات */}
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
                    Create Task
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

// مكون كرت المهمة (Sub-Component: TaskCard)
function TaskCard({ 
  task, 
  onMove, 
  onDelete, 
  styles 
}: { 
  task: Task; 
  onMove: (id: string, dir: "next" | "prev") => void; 
  onDelete: (id: string) => void;
  styles: (p: "high" | "medium" | "low") => string;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="p-4 rounded-xl bg-[#0c0c0e] border border-white/5 hover:border-white/10 shadow-lg group relative flex flex-col justify-between min-h-35"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          {/* رقم المهمة والوسم */}
          <span className="text-[10px] font-mono text-zinc-600 font-bold block">
            {task.id}
          </span>
          {/* شارة الأولوية */}
          <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase ${styles(task.priority)}`}>
            {task.priority}
          </span>
        </div>

        {/* تفاصيل المهمة والمشروع المرتبط بها */}
        <h4 className="text-xs font-bold text-zinc-200 group-hover:text-white transition-colors leading-relaxed">
          {task.title}
        </h4>
        <p className="text-[10px] text-zinc-500 mt-1 font-medium">{task.projectTitle}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-zinc-900/60 flex items-center justify-between">
        {/* تاريخ الاستحقاق */}
        <span className="text-[9px] text-zinc-600 flex items-center gap-1">
          <Calendar size={11} />
          {task.dueDate}
        </span>

        {/* أزرار الإجراءات وتحريك المهام */}
        <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
          {/* تحريك للخلف (Prev) */}
          {task.status !== "todo" && (
            <button
              onClick={() => onMove(task.id, "prev")}
              className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
              title="Move Back"
            >
              <ArrowLeft size={11} />
            </button>
          )}

          {/* حذف المهمة */}
          <button
            onClick={() => onDelete(task.id)}
            className="p-1 rounded bg-red-500/5 border border-red-500/10 text-red-400 hover:text-red-300 hover:bg-red-500/15 transition-all cursor-pointer"
            title="Delete Task"
          >
            <Trash2 size={11} />
          </button>

          {/* تحريك للأمام (Next) */}
          {task.status !== "completed" && (
            <button
              onClick={() => onMove(task.id, "next")}
              className="p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
              title="Move Forward"
            >
              <ArrowRight size={11} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// مكون فرعي لشاشات الأعمدة الفارغة
function EmptyColumnState() {
  return (
    <div className="py-8 text-center bg-zinc-900/20 rounded-xl border border-dashed border-zinc-900 flex flex-col items-center justify-center">
      <CheckSquare size={20} className="text-zinc-800 mb-1" />
      <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider">Empty list</span>
    </div>
  );
}