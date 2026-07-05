"use client";

import { motion } from "framer-motion";
import {
    ArrowDownRight,
    ArrowUpRight,
    Clock,
    FileText,
    Sparkles,
    TrendingUp,
    Users,
} from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const weeklyData = [
    { name: "Mon", tasks: 12, notes: 5 },
    { name: "Tue", tasks: 19, notes: 8 },
    { name: "Wed", tasks: 15, notes: 6 },
    { name: "Thu", tasks: 22, notes: 10 },
    { name: "Fri", tasks: 18, notes: 7 },
    { name: "Sat", tasks: 8, notes: 3 },
    { name: "Sun", tasks: 5, notes: 2 },
];

const monthlyData = [
    { name: "Jan", productivity: 65 },
    { name: "Feb", productivity: 72 },
    { name: "Mar", productivity: 68 },
    { name: "Apr", productivity: 85 },
    { name: "May", productivity: 78 },
    { name: "Jun", productivity: 92 },
];

const projectStatusData = [
    { name: "Active", value: 4, color: "#10b981" },
    { name: "Completed", value: 8, color: "#3b82f6" },
    { name: "Paused", value: 2, color: "#f59e0b" },
    { name: "Archived", value: 3, color: "#6b7280" },
];

const densityData = [
    { project: "Website Redesign", notes: 24, tasks: 12, tags: 18 },
    { project: "Marketing", notes: 18, tasks: 8, tags: 12 },
    { project: "Mobile App", notes: 15, tasks: 15, tags: 10 },
    { project: "API Project", notes: 12, tasks: 10, tags: 8 },
    { project: "Analytics", notes: 8, tasks: 6, tags: 5 },
];

const stats = [
    {
        label: "Total Tasks",
        value: "1,234",
        change: "+12%",
        trend: "up" as const,
        icon: FileText,
    },
    {
        label: "Completed",
        value: "892",
        change: "+8%",
        trend: "up" as const,
        icon: TrendingUp,
    },
    {
        label: "Active Users",
        value: "18,445",
        change: "+5%",
        trend: "up" as const,
        icon: Users,
    },
    {
        label: "Avg. Time",
        value: "2.4h",
        change: "-15%",
        trend: "down" as const,
        icon: Clock,
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

export default function AnalyticsPage() {
    return (
        <div className="max-w-350 mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-100">Analytics</h1>
                <p className="text-sm text-slate-400 mt-1">Track your productivity and insights</p>
            </div>

            <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-4">
                    {stats.map((stat, i) => {
                        const Icon = stat.icon;
                        const TrendIcon = stat.trend === "up" ? ArrowUpRight : ArrowDownRight;
                        return (
                            <motion.div key={stat.label} variants={item} className="glass-card p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="p-2 rounded-lg bg-amber-500/10">
                                        <Icon className="w-4 h-4 text-amber-500" />
                                    </div>
                                    <div
                                        className={`flex items-center gap-0.5 text-xs font-medium ${
                                            stat.trend === "up"
                                                ? "text-emerald-400"
                                                : "text-red-400"
                                        }`}
                                    >
                                        <TrendIcon className="w-3 h-3" />
                                        {stat.change}
                                    </div>
                                </div>
                                <p className="text-xl font-bold text-slate-100">{stat.value}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-2 gap-5">
                    {/* Weekly Activity */}
                    <motion.div variants={item} className="glass-card p-6">
                        <h3 className="text-base font-semibold text-slate-100 mb-4">
                            Weekly Activity
                        </h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(255,255,255,0.05)"
                                    />
                                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                                    <YAxis stroke="#64748b" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#1e293b",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            borderRadius: "8px",
                                        }}
                                        itemStyle={{ color: "#fff" }}
                                    />
                                    <Legend />
                                    <Bar dataKey="tasks" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="notes" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Productivity Trend */}
                    <motion.div variants={item} className="glass-card p-6">
                        <h3 className="text-base font-semibold text-slate-100 mb-4">
                            Productivity Trend
                        </h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={monthlyData}>
                                    <defs>
                                        <linearGradient
                                            id="colorProductivity"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#f59e0b"
                                                stopOpacity={0.3}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#f59e0b"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(255,255,255,0.05)"
                                    />
                                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                                    <YAxis stroke="#64748b" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#1e293b",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            borderRadius: "8px",
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="productivity"
                                        stroke="#f59e0b"
                                        fillOpacity={1}
                                        fill="url(#colorProductivity)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-3 gap-5">
                    {/* Project Status Pie */}
                    <motion.div variants={item} className="glass-card p-6">
                        <h3 className="text-base font-semibold text-slate-100 mb-4">
                            Project Status
                        </h3>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={projectStatusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {projectStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#1e293b",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            borderRadius: "8px",
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-3">
                            {projectStatusData.map((p) => (
                                <div key={p.name} className="flex items-center gap-2">
                                    <div
                                        className="w-2 h-2 rounded-full"
                                        style={{ backgroundColor: p.color }}
                                    />
                                    <span className="text-[10px] text-slate-400">
                                        {p.name} ({p.value})
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Context Density Heatmap */}
                    <motion.div variants={item} className="glass-card p-6">
                        <h3 className="text-base font-semibold text-slate-100 mb-4">
                            Context Density
                        </h3>
                        <div className="space-y-3">
                            {densityData.map((d, i) => (
                                <div key={d.project}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs text-slate-300">{d.project}</span>
                                        <span className="text-[10px] text-slate-500">
                                            {d.notes + d.tasks + d.tags} items
                                        </span>
                                    </div>
                                    <div className="flex gap-1 h-3">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${(d.notes / 24) * 100}%`,
                                            }}
                                            transition={{ duration: 0.8, delay: i * 0.1 }}
                                            className="bg-emerald-500/60 rounded-l"
                                        />
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${(d.tasks / 15) * 100}%`,
                                            }}
                                            transition={{ duration: 0.8, delay: i * 0.1 + 0.1 }}
                                            className="bg-amber-500/60"
                                        />
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${(d.tags / 18) * 100}%`,
                                            }}
                                            transition={{ duration: 0.8, delay: i * 0.1 + 0.2 }}
                                            className="bg-blue-500/60 rounded-r"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 mt-4">
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded bg-emerald-500/60" />
                                <span className="text-[10px] text-slate-400">Notes</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded bg-amber-500/60" />
                                <span className="text-[10px] text-slate-400">Tasks</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded bg-blue-500/60" />
                                <span className="text-[10px] text-slate-400">Tags</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* AI Insights */}
                    <motion.div variants={item} className="glass-card p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-4 h-4 text-amber-500" />
                            <h3 className="text-base font-semibold text-slate-100">AI Insights</h3>
                        </div>
                        <div className="space-y-3">
                            {[
                                {
                                    title: "Peak Productivity",
                                    desc: "Your most productive day is Thursday with 22 tasks completed.",
                                    color: "text-emerald-500",
                                },
                                {
                                    title: "Project Velocity",
                                    desc: "Website Redesign is on track. Consider allocating more resources to Marketing.",
                                    color: "text-amber-500",
                                },
                                {
                                    title: "Note Density",
                                    desc: "73% of your notes lack AI tags. Run analysis to improve discoverability.",
                                    color: "text-blue-500",
                                },
                                {
                                    title: "Completion Rate",
                                    desc: "You complete 72% of tasks on time. Up from 65% last month.",
                                    color: "text-emerald-500",
                                },
                            ].map((insight, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="p-3 rounded-lg bg-slate-800/30"
                                >
                                    <p className={`text-xs font-medium ${insight.color} mb-0.5`}>
                                        {insight.title}
                                    </p>
                                    <p className="text-[11px] text-slate-400 leading-relaxed">
                                        {insight.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
