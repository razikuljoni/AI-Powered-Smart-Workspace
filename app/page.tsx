"use client";

import { motion } from "framer-motion";
import { Bell, MoreHorizontal, Search, TrendingUp, Users } from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const revenueBarData = [
    { name: "Sep", value: 80 },
    { name: "Oct", value: 120 },
    { name: "Nov", value: 150 },
    { name: "Dec", value: 180 },
];

const streamsData = [
    { name: "Mon", users: 3200, revenue: 2400 },
    { name: "Tue", users: 3800, revenue: 2800 },
    { name: "Wed", users: 3500, revenue: 3100 },
    { name: "Thu", users: 4200, revenue: 3600 },
    { name: "Fri", users: 3900, revenue: 3200 },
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

export default function Dashboard() {
    return (
        <div className="max-w-350 mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between mb-8"
            >
                <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-10 pr-4 py-2 bg-slate-900/40 border border-slate-800/60 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors w-64"
                        />
                    </div>
                    <div className="relative w-10 h-10 rounded-full bg-linear-to-br from-amber-500 to-emerald-500 cursor-pointer">
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950" />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative p-2 rounded-xl bg-slate-900/40 border border-slate-800/60 text-slate-400 hover:text-slate-200 transition-colors"
                    >
                        <Bell className="w-5 h-5" />
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                    </motion.button>
                </div>
            </motion.div>

            {/* Main Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-12 gap-5"
            >
                {/* Welcome Card - spans 5 cols */}
                <motion.div
                    variants={item}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="col-span-12 lg:col-span-5 glass-card p-6"
                >
                    <h2 className="text-2xl font-serif italic text-slate-100 mb-1">
                        Welcome back, <span className="text-amber-500">Eleanor</span>
                    </h2>
                    <p className="text-slate-400 text-sm mb-6">
                        Today&apos;s Focus: Quarter 3 Objectives
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-800/30 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Users className="w-4 h-4 text-slate-400" />
                                <span className="text-xs text-slate-400">Active Users</span>
                            </div>
                            <p className="text-xl font-bold text-slate-100">18,445</p>
                            <p className="text-xs text-emerald-500 mt-1">↑ 1.0%</p>
                        </div>
                        <div className="bg-slate-800/30 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp className="w-4 h-4 text-slate-400" />
                                <span className="text-xs text-slate-400">Revenue</span>
                            </div>
                            <p className="text-xl font-bold text-slate-100">$300M</p>
                            <div className="flex items-end gap-1 mt-2 h-8">
                                {revenueBarData.map((d, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 bg-amber-500 rounded-t"
                                        style={{ height: `${(d.value / 180) * 100}%` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Key Metrics with Charts - spans 4 cols */}
                <motion.div variants={item} className="col-span-12 lg:col-span-4 glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-slate-100">Key Metrics</h3>
                        <span className="text-[10px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                            Streams
                        </span>
                    </div>

                    <div className="flex gap-6 mb-4">
                        <div>
                            <p className="text-xs text-slate-400">Active Users</p>
                            <p className="text-lg font-bold text-emerald-500">4,326</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Revenue Growth</p>
                            <p className="text-lg font-bold text-amber-500">$233M</p>
                        </div>
                    </div>

                    <div className="h-32">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={streamsData}>
                                <defs>
                                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="rgba(255,255,255,0.05)"
                                />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                                <YAxis stroke="#64748b" fontSize={10} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#1e293b",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: "8px",
                                        fontSize: "12px",
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="users"
                                    stroke="#10b981"
                                    fillOpacity={1}
                                    fill="url(#colorUsers)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="h-20 mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueBarData}>
                                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#1e293b",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: "8px",
                                        fontSize: "12px",
                                    }}
                                />
                                <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Recent Activity - spans 3 cols */}
                <motion.div variants={item} className="col-span-12 lg:col-span-3 glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-slate-100">Recent Activity</h3>
                        <MoreHorizontal className="w-4 h-4 text-slate-500 cursor-pointer hover:text-slate-300" />
                    </div>
                    <div className="space-y-4">
                        {[
                            {
                                user: "Elena",
                                action: "updated 'Project Omega' task",
                                detail: "completed",
                                time: "3 minutes ago",
                            },
                            {
                                user: "Elena",
                                action: "completed 'Project Omega' task",
                                detail: "completed",
                                time: "2 minutes ago",
                            },
                            {
                                user: "Elena",
                                action: "updated 'Project Omega' task",
                                detail: "updated",
                                time: "3 minutes ago",
                            },
                            {
                                user: "Elena",
                                action: "updated 'Project Omega' task",
                                detail: "updated",
                                time: "13 hours ago",
                            },
                        ].map((activity, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <div
                                    className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${
                                        activity.detail === "completed"
                                            ? "bg-emerald-500"
                                            : "bg-amber-500"
                                    }`}
                                />
                                <div className="min-w-0">
                                    <p className="text-sm text-slate-300 leading-snug">
                                        <span className="text-amber-500">{activity.user}</span>{" "}
                                        {activity.action}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Ongoing Projects - spans 7 cols */}
                <motion.div variants={item} className="col-span-12 lg:col-span-7 glass-card p-6">
                    <h3 className="text-base font-semibold text-slate-100 mb-4">
                        Ongoing Projects
                    </h3>
                    <div className="space-y-3">
                        {[
                            {
                                name: "Website Redesign",
                                progress: 75,
                                color: "bg-emerald-500",
                                iconBg: "bg-emerald-500/10",
                                icon: "📁",
                            },
                            {
                                name: "Marketing Campaign",
                                progress: 60,
                                color: "bg-amber-500",
                                iconBg: "bg-amber-500/10",
                                icon: "📢",
                            },
                            {
                                name: "Program Redesign",
                                progress: 45,
                                color: "bg-emerald-500",
                                iconBg: "bg-emerald-500/10",
                                icon: "📋",
                            },
                        ].map((project, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ x: 4 }}
                                className={`flex items-center gap-4 p-3 rounded-xl transition-colors cursor-pointer ${
                                    i === 1
                                        ? "bg-amber-500/5 border border-amber-500/20"
                                        : "hover:bg-slate-800/30"
                                }`}
                            >
                                <div
                                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${project.iconBg} shrink-0`}
                                >
                                    <span className="text-lg">{project.icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-slate-200 font-medium">
                                        {project.name}
                                    </p>
                                    <div className="w-full h-2 bg-slate-800 rounded-full mt-2 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${project.progress}%` }}
                                            transition={{ duration: 1, delay: i * 0.2 }}
                                            className={`h-full rounded-full ${project.color}`}
                                        />
                                    </div>
                                </div>
                                <div className="flex -space-x-2 shrink-0">
                                    {[1, 2, 3].map((j) => (
                                        <div
                                            key={j}
                                            className="w-7 h-7 rounded-full bg-slate-700 border-2 border-slate-900"
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Upcoming Deadlines - spans 5 cols */}
                <motion.div variants={item} className="col-span-12 lg:col-span-5 glass-card p-6">
                    <h3 className="text-base font-semibold text-slate-100 mb-4">
                        Upcoming Deadlines
                    </h3>
                    <div className="space-y-0">
                        {[
                            {
                                date: "3/2",
                                month: "Jun",
                                title: "Website Redesign",
                                type: "Key Dates",
                                color: "text-emerald-500",
                            },
                            {
                                date: "2/3",
                                month: "Nov",
                                title: "Marketing Campaign",
                                type: "Key Dates",
                                color: "text-amber-500",
                            },
                            {
                                date: "2/8",
                                month: "Oct",
                                title: "Project Omega",
                                type: "Friend Reminder",
                                color: "text-amber-500",
                            },
                        ].map((deadline, i) => (
                            <div key={i} className="flex items-start gap-4 relative">
                                {/* Vertical timeline line */}
                                {i < 2 && (
                                    <div className="absolute left-6 top-10 w-px h-10 bg-slate-800" />
                                )}
                                <div className="text-center shrink-0 w-12">
                                    <p className="text-lg font-bold text-slate-200 leading-tight">
                                        {deadline.date}
                                    </p>
                                    <p className="text-[10px] text-slate-500 uppercase">
                                        {deadline.month}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 pb-6">
                                    <div className="w-2 h-2 rounded-full bg-slate-700 shrink-0" />
                                    <div>
                                        <p className={`text-xs ${deadline.color}`}>
                                            {deadline.type}
                                        </p>
                                        <p className="text-sm text-slate-300">{deadline.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
