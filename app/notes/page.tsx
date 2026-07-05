"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, FileText, Plus, Search, Sparkles, Tag, Trash2, X } from "lucide-react";
import { useState } from "react";

interface Note {
    id: string;
    title: string;
    content: string;
    ai_tags: string[];
    ai_summary: string;
    is_completed: boolean;
    created_at: string;
}

const initialNotes: Note[] = [
    {
        id: "1",
        title: "Design System Updates",
        content:
            "Updated color palette to include new brand colors. Need to ensure accessibility compliance across all components. Review WCAG 2.1 guidelines for contrast ratios.",
        ai_tags: ["design", "accessibility", "branding"],
        ai_summary: "Color palette updates with accessibility focus",
        is_completed: false,
        created_at: "2024-01-20",
    },
    {
        id: "2",
        title: "API Endpoints Documentation",
        content:
            "Document all REST API endpoints including authentication, rate limiting, and response formats. Cover error handling patterns.",
        ai_tags: ["documentation", "api", "backend"],
        ai_summary: "REST API documentation task",
        is_completed: true,
        created_at: "2024-01-19",
    },
    {
        id: "3",
        title: "User Research Findings",
        content:
            "Conducted 15 user interviews. Key insights: users prefer dark mode, want faster load times, need better search functionality. Mobile experience needs improvement.",
        ai_tags: ["research", "ux", "insights"],
        ai_summary: "User interview insights on dark mode and performance",
        is_completed: false,
        created_at: "2024-01-18",
    },
    {
        id: "4",
        title: "Social Media Content Calendar",
        content:
            "Plan content for Q1 2024 across Twitter, LinkedIn, and Instagram. Focus on product updates and customer stories.",
        ai_tags: ["marketing", "content", "social-media"],
        ai_summary: "Q1 social media content planning",
        is_completed: false,
        created_at: "2024-01-17",
    },
    {
        id: "5",
        title: "Performance Optimization Notes",
        content:
            "Identified key bottlenecks: image loading, bundle size, and third-party scripts. Implement lazy loading and code splitting.",
        ai_tags: ["performance", "optimization", "frontend"],
        ai_summary: "Performance bottleneck analysis and solutions",
        is_completed: false,
        created_at: "2024-01-16",
    },
    {
        id: "6",
        title: "Security Audit Checklist",
        content:
            "Review authentication flow, API rate limiting, input validation, and SQL injection prevention. Update CSP headers.",
        ai_tags: ["security", "audit", "backend"],
        ai_summary: "Security audit items and checklist",
        is_completed: false,
        created_at: "2024-01-15",
    },
];

export default function NotesPage() {
    const [notes, setNotes] = useState<Note[]>(initialNotes);
    const [selectedNote, setSelectedNote] = useState<Note | null>(notes[0]);
    const [isCreating, setIsCreating] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterTag, setFilterTag] = useState<string | null>(null);
    const [aiAnalyzing, setAiAnalyzing] = useState(false);
    const [formData, setFormData] = useState({ title: "", content: "" });

    const allTags = Array.from(new Set(notes.flatMap((n) => n.ai_tags)));

    const filteredNotes = notes.filter((note) => {
        const matchesSearch =
            note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.content.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTag = !filterTag || note.ai_tags.includes(filterTag);
        return matchesSearch && matchesTag;
    });

    const handleCreateNote = (e: React.FormEvent) => {
        e.preventDefault();
        const newNote: Note = {
            id: Date.now().toString(),
            title: formData.title,
            content: formData.content,
            ai_tags: ["new"],
            ai_summary: "",
            is_completed: false,
            created_at: new Date().toISOString(),
        };
        setNotes([newNote, ...notes]);
        setSelectedNote(newNote);
        setIsCreating(false);
        setFormData({ title: "", content: "" });
    };

    const handleAnalyze = async () => {
        if (!selectedNote) return;
        setAiAnalyzing(true);
        // Simulate AI analysis
        setTimeout(() => {
            setNotes(
                notes.map((n) =>
                    n.id === selectedNote.id
                        ? {
                              ...n,
                              ai_tags: ["analyzed", "ai-processed", "insights"],
                              ai_summary: "AI-generated summary: " + n.content.slice(0, 60) + "...",
                          }
                        : n,
                ),
            );
            setSelectedNote(
                selectedNote
                    ? {
                          ...selectedNote,
                          ai_tags: ["analyzed", "ai-processed", "insights"],
                          ai_summary:
                              "AI-generated summary: " + selectedNote.content.slice(0, 60) + "...",
                      }
                    : null,
            );
            setAiAnalyzing(false);
        }, 2000);
    };

    const handleUpdateContent = (content: string) => {
        if (!selectedNote) return;
        const updated = { ...selectedNote, content };
        setSelectedNote(updated);
        setNotes(notes.map((n) => (n.id === updated.id ? updated : n)));
    };

    return (
        <div className="max-w-350 mx-auto h-[calc(100vh-48px)]">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Notes</h1>
                    <p className="text-sm text-slate-400 mt-1">AI-powered note management</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsCreating(true)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    New Note
                </motion.button>
            </div>

            <div className="flex gap-4 h-[calc(100%-80px)]">
                {/* Left Pane - Note List (35%) */}
                <div className="w-[35%] flex flex-col">
                    {/* Search */}
                    <div className="relative mb-3">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search notes..."
                            className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                        />
                    </div>

                    {/* Tag Filter */}
                    <div className="flex gap-1.5 mb-3 flex-wrap">
                        {allTags.slice(0, 6).map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setFilterTag(filterTag === tag ? null : tag)}
                                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium transition-colors ${
                                    filterTag === tag
                                        ? "bg-amber-500 text-black"
                                        : "bg-slate-800/50 text-slate-400 hover:text-slate-200"
                                }`}
                            >
                                <Tag className="w-2.5 h-2.5" />
                                {tag}
                            </button>
                        ))}
                    </div>

                    {/* Note List */}
                    <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                        <AnimatePresence>
                            {filteredNotes.map((note) => (
                                <motion.div
                                    key={note.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    onClick={() => setSelectedNote(note)}
                                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                                        selectedNote?.id === note.id
                                            ? "bg-amber-500/10 border border-amber-500/20"
                                            : "bg-slate-900/40 border border-slate-800/60 hover:bg-slate-800/40"
                                    }`}
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setNotes(
                                                    notes.map((n) =>
                                                        n.id === note.id
                                                            ? {
                                                                  ...n,
                                                                  is_completed: !n.is_completed,
                                                              }
                                                            : n,
                                                    ),
                                                );
                                                if (selectedNote?.id === note.id) {
                                                    setSelectedNote({
                                                        ...note,
                                                        is_completed: !note.is_completed,
                                                    });
                                                }
                                            }}
                                            className={`p-0.5 rounded ${
                                                note.is_completed
                                                    ? "text-emerald-500"
                                                    : "text-slate-500"
                                            }`}
                                        >
                                            <Check className="w-3.5 h-3.5" />
                                        </button>
                                        <h4
                                            className={`text-sm font-medium truncate ${
                                                note.is_completed
                                                    ? "text-slate-500 line-through"
                                                    : "text-slate-200"
                                            }`}
                                        >
                                            {note.title}
                                        </h4>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-2 ml-5">
                                        {note.content}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-2 ml-5">
                                        {note.ai_tags.slice(0, 2).map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Pane - Editor (65%) */}
                <div className="w-[65%] flex flex-col">
                    {isCreating ? (
                        /* Create New Note */
                        <div className="glass-card p-6 flex-1 flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold text-slate-100">New Note</h2>
                                <button
                                    onClick={() => setIsCreating(false)}
                                    className="p-1 text-slate-400 hover:text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <form
                                onSubmit={handleCreateNote}
                                className="flex-1 flex flex-col gap-4"
                            >
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) =>
                                        setFormData({ ...formData, title: e.target.value })
                                    }
                                    placeholder="Note title..."
                                    className="w-full bg-transparent border-b border-slate-800/60 pb-2 text-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                                    required
                                />
                                <textarea
                                    value={formData.content}
                                    onChange={(e) =>
                                        setFormData({ ...formData, content: e.target.value })
                                    }
                                    placeholder="Start writing..."
                                    className="flex-1 bg-transparent text-sm text-slate-300 placeholder-slate-500 focus:outline-none resize-none leading-relaxed"
                                    required
                                />
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsCreating(false)}
                                        className="px-4 py-2 border border-slate-800/60 text-slate-300 rounded-xl text-sm hover:bg-slate-800/30 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-amber-500 text-black rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors"
                                    >
                                        Create Note
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : selectedNote ? (
                        <>
                            {/* Editor */}
                            <div className="glass-card p-6 flex-1 flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => {
                                                const updated = {
                                                    ...selectedNote,
                                                    is_completed: !selectedNote.is_completed,
                                                };
                                                setSelectedNote(updated);
                                                setNotes(
                                                    notes.map((n) =>
                                                        n.id === updated.id ? updated : n,
                                                    ),
                                                );
                                            }}
                                            className={`p-1.5 rounded-lg transition-colors ${
                                                selectedNote.is_completed
                                                    ? "bg-emerald-500/20 text-emerald-400"
                                                    : "bg-slate-800/50 text-slate-400 hover:text-white"
                                            }`}
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                        <input
                                            type="text"
                                            value={selectedNote.title}
                                            onChange={(e) => {
                                                const updated = {
                                                    ...selectedNote,
                                                    title: e.target.value,
                                                };
                                                setSelectedNote(updated);
                                                setNotes(
                                                    notes.map((n) =>
                                                        n.id === updated.id ? updated : n,
                                                    ),
                                                );
                                            }}
                                            className="text-lg font-semibold text-slate-100 bg-transparent border-none focus:outline-none"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleAnalyze}
                                            disabled={aiAnalyzing}
                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 text-amber-500 rounded-lg text-xs font-medium hover:bg-amber-500/20 transition-colors disabled:opacity-50"
                                        >
                                            <Sparkles
                                                className={`w-3.5 h-3.5 ${
                                                    aiAnalyzing ? "animate-spin" : ""
                                                }`}
                                            />
                                            {aiAnalyzing ? "Analyzing..." : "Analyze with DeepSeek"}
                                        </motion.button>
                                        <button
                                            onClick={() => {
                                                setNotes(
                                                    notes.filter((n) => n.id !== selectedNote.id),
                                                );
                                                setSelectedNote(null);
                                            }}
                                            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <textarea
                                    value={selectedNote.content}
                                    onChange={(e) => handleUpdateContent(e.target.value)}
                                    className="flex-1 bg-transparent text-sm text-slate-300 focus:outline-none resize-none leading-relaxed"
                                    placeholder="Write your note..."
                                />

                                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800/60">
                                    <Clock className="w-3 h-3 text-slate-500" />
                                    <span className="text-[10px] text-slate-500">
                                        Last updated{" "}
                                        {new Date(selectedNote.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>

                            {/* AI Metadata Panel */}
                            {(selectedNote.ai_tags.length > 0 || selectedNote.ai_summary) && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="glass-card p-4 mt-3"
                                >
                                    {selectedNote.ai_summary && (
                                        <div className="flex items-start gap-2 mb-3">
                                            <Sparkles className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                                            <p className="text-xs text-amber-400">
                                                {selectedNote.ai_summary}
                                            </p>
                                        </div>
                                    )}
                                    <div className="flex flex-wrap gap-1.5">
                                        {selectedNote.ai_tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-[10px] text-emerald-500"
                                            >
                                                <Tag className="w-2.5 h-2.5" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </>
                    ) : (
                        /* Empty State */
                        <div className="glass-card p-6 flex-1 flex items-center justify-center">
                            <div className="text-center">
                                <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                                <p className="text-slate-400 text-sm">
                                    Select a note or create a new one
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
