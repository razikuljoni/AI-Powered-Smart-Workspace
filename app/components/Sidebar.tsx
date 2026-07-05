"use client";

import { motion } from "framer-motion";
import { BarChart3, FileText, FolderOpen, LayoutDashboard, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Projects", href: "/projects", icon: FolderOpen },
    { name: "Notes", href: "/notes", icon: FileText },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <motion.aside
            initial={{ x: -220 }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 h-full w-55 bg-slate-900/40 backdrop-blur-md border-r border-slate-800/60 flex flex-col z-50"
        >
            {/* Logo */}
            <div className="flex flex-row items-center h-20 gap-3 px-5 py-6">
                <motion.div
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500 to-emerald-600 flex items-center justify-center cursor-pointer shadow-lg shadow-emerald-500/20"
                >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                </motion.div>
                <h2 className="text-lg font-bold text-slate-100 mt-3">Work Space</h2>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 px-3">
                <ul className="space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <li key={item.name}>
                                <Link href={item.href}>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                                            isActive
                                                ? "bg-amber-500/10 text-amber-500"
                                                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-amber-500/10 rounded-xl border border-amber-500/20"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 300,
                                                    damping: 30,
                                                }}
                                            />
                                        )}
                                        <Icon className="w-5 h-5 relative z-10 shrink-0" />
                                        <span className="text-sm font-medium relative z-10">
                                            {item.name}
                                        </span>
                                        {/* Active indicator dot */}
                                        {!isActive && (
                                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        )}
                                    </motion.div>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Settings at bottom */}
            <div className="px-3 pb-6">
                <Link href="/settings">
                    <motion.div
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                            pathname === "/settings"
                                ? "bg-amber-500/10 text-amber-500"
                                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                        }`}
                    >
                        {pathname === "/settings" && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 bg-amber-500/10 rounded-xl border border-amber-500/20"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <Settings className="w-5 h-5 relative z-10 shrink-0" />
                        <span className="text-sm font-medium relative z-10">Settings</span>
                    </motion.div>
                </Link>
            </div>
        </motion.aside>
    );
}
