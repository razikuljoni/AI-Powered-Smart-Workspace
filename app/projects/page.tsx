"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Edit3, FolderOpen, Plus, Search, Trash2, X } from "lucide-react";
import { useState } from "react";

type ProjectStatus = "planning" | "active" | "paused" | "completed";

interface Project {
    id: string;
    title: string;
    description: string;
    status: ProjectStatus;
    tasksDone: number;
    tasksTotal: number;
    created_at: string;
}

const initialProjects: Project[] = [
    {
        id: "1",
        title: "Website Redesign",
        description: "Complete overhaul of the company website with modern design principles",
        status: "active",
        tasksDone: 9,
        tasksTotal: 12,
        created_at: "2024-01-15",
    },
    {
        id: "2",
        title: "Mobile App Development",
        description: "Build cross-platform mobile app for iOS and Android",
        status: "planning",
        tasksDone: 3,
        tasksTotal: 15,
        created_at: "2024-01-10",
    },
    {
        id: "3",
        title: "Marketing Campaign",
        description: "Q1 2024 marketing campaign across social media channels",
        status: "completed",
        tasksDone: 10,
        tasksTotal: 10,
        created_at: "2024-01-05",
    },
    {
        id: "4",
        title: "API Integration",
        description: "Integrate third-party APIs for payment processing",
        status: "paused",
        tasksDone: 5,
        tasksTotal: 8,
        created_at: "2024-01-08",
    },
    {
        id: "5",
        title: "Database Migration",
        description: "Migrate legacy database to PostgreSQL",
        status: "active",
        tasksDone: 7,
        tasksTotal: 10,
        created_at: "2024-01-12",
    },
    {
        id: "6",
        title: "Analytics Dashboard",
        description: "Build real-time analytics dashboard with Recharts",
        status: "planning",
        tasksDone: 1,
        tasksTotal: 8,
        created_at: "2024-01-18",
    },
];

const statusConfig: Record<ProjectStatus, { color: string; bg: string; label: string }> = {
    planning: { color: "text-blue-400", bg: "bg-blue-500/10", label: "Planning" },
    active: { color: "text-emerald-400", bg: "bg-emerald-500/10", label: "Active" },
    paused: { color: "text-amber-400", bg: "bg-amber-500/10", label: "Paused" },
    completed: { color: "text-slate-400", bg: "bg-slate-500/10", label: "Completed" },
};

const columns: ProjectStatus[] = ["planning", "active", "paused", "completed"];

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [filterStatus, setFilterStatus] = useState<ProjectStatus | "all">("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [view, setView] = useState<"kanban" | "grid">("kanban");
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "planning" as ProjectStatus,
    });

    const filteredProjects = projects.filter((p) => {
        const matchesSearch =
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterStatus === "all" || p.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingProject) {
            setProjects(
                projects.map((p) => (p.id === editingProject.id ? { ...p, ...formData } : p)),
            );
        } else {
            const newProject: Project = {
                id: Date.now().toString(),
                ...formData,
                tasksDone: 0,
                tasksTotal: 0,
                created_at: new Date().toISOString(),
            };
            setProjects([newProject, ...projects]);
        }
        setIsModalOpen(false);
        setEditingProject(null);
        setFormData({ title: "", description: "", status: "planning" });
    };

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setFormData({
            title: project.title,
            description: project.description,
            status: project.status,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setProjects(projects.filter((p) => p.id !== id));
    };

    const ProjectCard = ({ project }: { project: Project }) => {
        const sc = statusConfig[project.status];
        const progress =
            project.tasksTotal > 0 ? (project.tasksDone / project.tasksTotal) * 100 : 0;

        return (
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-5 group"
            >
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-lg ${sc.bg}`}>
                            <FolderOpen className={`w-4 h-4 ${sc.color}`} />
                        </div>
                        <h3 className="font-semibold text-slate-100 text-sm">{project.title}</h3>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={() => handleEdit(project)}
                            className="p-1 text-slate-400 hover:text-amber-500 transition-colors"
                        >
                            <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                            onClick={() => handleDelete(project.id)}
                            className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <p className="text-xs text-slate-400 mb-3 line-clamp-2">{project.description}</p>

                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.8 }}
                        className={`h-full rounded-full ${
                            project.status === "completed"
                                ? "bg-slate-500"
                                : project.status === "active"
                                  ? "bg-emerald-500"
                                  : project.status === "paused"
                                    ? "bg-amber-500"
                                    : "bg-blue-500"
                        }`}
                    />
                </div>

                <div className="flex items-center justify-between">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${sc.bg} ${sc.color}`}>
                        {sc.label}
                    </span>
                    <span className="text-[10px] text-slate-500">
                        {project.tasksDone}/{project.tasksTotal} Tasks
                    </span>
                </div>
            </motion.div>
        );
    };

    return (
        <div className="max-w-350 mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Projects</h1>
                    <p className="text-sm text-slate-400 mt-1">Manage and track your projects</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    New Project
                </motion.button>
            </div>

            {/* Filters & View Toggle */}
            <div className="flex items-center gap-3 mb-6 flex-wrap">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search projects..."
                        className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                    />
                </div>

                <div className="flex gap-1.5 bg-slate-900/40 border border-slate-800/60 rounded-xl p-1">
                    {(["all", ...columns] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                filterStatus === status
                                    ? "bg-amber-500/10 text-amber-500"
                                    : "text-slate-400 hover:text-slate-200"
                            }`}
                        >
                            {status === "all" ? "All" : statusConfig[status].label}
                        </button>
                    ))}
                </div>

                <div className="flex gap-1 bg-slate-900/40 border border-slate-800/60 rounded-xl p-1">
                    <button
                        onClick={() => setView("kanban")}
                        className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                            view === "kanban" ? "bg-amber-500/10 text-amber-500" : "text-slate-400"
                        }`}
                    >
                        Kanban
                    </button>
                    <button
                        onClick={() => setView("grid")}
                        className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                            view === "grid" ? "bg-amber-500/10 text-amber-500" : "text-slate-400"
                        }`}
                    >
                        Grid
                    </button>
                </div>
            </div>

            {/* Kanban View */}
            {view === "kanban" ? (
                <div className="grid grid-cols-4 gap-4">
                    {columns.map((status) => {
                        const sc = statusConfig[status];
                        const colProjects = filteredProjects.filter((p) => p.status === status);
                        return (
                            <div key={status}>
                                <div className="flex items-center gap-2 mb-3">
                                    <div
                                        className={`w-2 h-2 rounded-full ${sc.bg.replace("/10", "")}`}
                                    />
                                    <h3 className="text-sm font-medium text-slate-300">
                                        {sc.label}
                                    </h3>
                                    <span className="text-xs text-slate-500">
                                        ({colProjects.length})
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    <AnimatePresence>
                                        {colProjects.map((project) => (
                                            <ProjectCard key={project.id} project={project} />
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                /* Grid View */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        onClick={() => {
                            setIsModalOpen(false);
                            setEditingProject(null);
                            setFormData({ title: "", description: "", status: "planning" });
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="glass-card rounded-2xl p-6 w-full max-w-md"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-bold text-slate-100">
                                    {editingProject ? "Edit Project" : "New Project"}
                                </h2>
                                <button
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        setEditingProject(null);
                                        setFormData({
                                            title: "",
                                            description: "",
                                            status: "planning",
                                        });
                                    }}
                                    className="p-1 text-slate-400 hover:text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                        Project Title
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) =>
                                            setFormData({ ...formData, title: e.target.value })
                                        }
                                        className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                                        placeholder="Enter project title"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                        Description
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                description: e.target.value,
                                            })
                                        }
                                        className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
                                        rows={3}
                                        placeholder="Enter project description"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                        Status
                                    </label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                status: e.target.value as ProjectStatus,
                                            })
                                        }
                                        className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                                    >
                                        {columns.map((s) => (
                                            <option key={s} value={s} className="bg-slate-900">
                                                {statusConfig[s].label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsModalOpen(false);
                                            setEditingProject(null);
                                            setFormData({
                                                title: "",
                                                description: "",
                                                status: "planning",
                                            });
                                        }}
                                        className="flex-1 px-4 py-2.5 border border-slate-800/60 text-slate-300 rounded-xl text-sm hover:bg-slate-800/30 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-2.5 bg-amber-500 text-black rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors"
                                    >
                                        {editingProject ? "Save Changes" : "Create Project"}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
