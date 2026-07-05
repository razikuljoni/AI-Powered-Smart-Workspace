"use client";

import { motion } from "framer-motion";
import { Bell, Check, Key, Palette, Save, Shield, User } from "lucide-react";
import { useState } from "react";

const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "security", label: "Security", icon: Shield },
    { id: "api", label: "API Keys", icon: Key },
];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile");
    const [saved, setSaved] = useState(false);

    const [settings, setSettings] = useState({
        name: "Eleanor",
        email: "eleanor@example.com",
        notifications: true,
        emailUpdates: false,
        darkMode: true,
        apiKey: "",
    });

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="max-w-350 mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-100">Settings</h1>
                <p className="text-sm text-slate-400 mt-1">Manage your account and preferences</p>
            </div>

            <div className="flex gap-6">
                {/* Sidebar Tabs */}
                <div className="w-48 shrink-0">
                    <nav className="space-y-1">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                        activeTab === tab.id
                                            ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                                            : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 border border-transparent"
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Content */}
                <div className="flex-1">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                        className="glass-card p-6"
                    >
                        {activeTab === "profile" && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-slate-100">
                                    Profile Settings
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            value={settings.name}
                                            onChange={(e) =>
                                                setSettings({ ...settings, name: e.target.value })
                                            }
                                            className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={settings.email}
                                            onChange={(e) =>
                                                setSettings({ ...settings, email: e.target.value })
                                            }
                                            className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "notifications" && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-slate-100">
                                    Notification Settings
                                </h2>
                                <div className="space-y-3">
                                    {[
                                        {
                                            key: "notifications",
                                            title: "Push Notifications",
                                            desc: "Receive push notifications for updates",
                                        },
                                        {
                                            key: "emailUpdates",
                                            title: "Email Updates",
                                            desc: "Receive email updates about your activity",
                                        },
                                    ].map((item) => (
                                        <div
                                            key={item.key}
                                            className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30"
                                        >
                                            <div>
                                                <p className="text-sm text-slate-200 font-medium">
                                                    {item.title}
                                                </p>
                                                <p className="text-xs text-slate-400 mt-0.5">
                                                    {item.desc}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    setSettings({
                                                        ...settings,
                                                        [item.key]:
                                                            !settings[
                                                                item.key as keyof typeof settings
                                                            ],
                                                    })
                                                }
                                                className={`w-10 h-5 rounded-full transition-colors shrink-0 ml-4 ${
                                                    settings[item.key as keyof typeof settings]
                                                        ? "bg-amber-500"
                                                        : "bg-slate-700"
                                                }`}
                                            >
                                                <div
                                                    className={`w-4 h-4 rounded-full bg-white transform transition-transform mt-0.5 ${
                                                        settings[item.key as keyof typeof settings]
                                                            ? "translate-x-5"
                                                            : "translate-x-0.5"
                                                    }`}
                                                />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === "appearance" && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-slate-100">Appearance</h2>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30">
                                    <div>
                                        <p className="text-sm text-slate-200 font-medium">
                                            Dark Mode
                                        </p>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                            Use dark theme across the application
                                        </p>
                                    </div>
                                    <button
                                        onClick={() =>
                                            setSettings({
                                                ...settings,
                                                darkMode: !settings.darkMode,
                                            })
                                        }
                                        className={`w-10 h-5 rounded-full transition-colors shrink-0 ml-4 ${
                                            settings.darkMode ? "bg-amber-500" : "bg-slate-700"
                                        }`}
                                    >
                                        <div
                                            className={`w-4 h-4 rounded-full bg-white transform transition-transform mt-0.5 ${
                                                settings.darkMode
                                                    ? "translate-x-5"
                                                    : "translate-x-0.5"
                                            }`}
                                        />
                                    </button>
                                </div>

                                <div className="p-4 rounded-xl bg-slate-800/30">
                                    <p className="text-sm text-slate-200 font-medium mb-3">
                                        Theme Preview
                                    </p>
                                    <div className="flex gap-3">
                                        <div className="w-16 h-16 rounded-lg bg-slate-950 border-2 border-amber-500 cursor-pointer" />
                                        <div className="w-16 h-16 rounded-lg bg-slate-100 border-2 border-transparent cursor-pointer" />
                                        <div className="w-16 h-16 rounded-lg bg-linear-to-br from-amber-500 to-emerald-500 border-2 border-transparent cursor-pointer" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "security" && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-slate-100">Security</h2>
                                <div className="space-y-3">
                                    <div className="p-4 rounded-xl bg-slate-800/30">
                                        <p className="text-sm text-slate-200 font-medium mb-1">
                                            Change Password
                                        </p>
                                        <p className="text-xs text-slate-400 mb-3">
                                            Update your password regularly to keep your account
                                            secure
                                        </p>
                                        <button className="px-4 py-2 bg-slate-800/50 text-slate-200 rounded-xl text-xs hover:bg-slate-700/50 transition-colors">
                                            Change Password
                                        </button>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-800/30">
                                        <p className="text-sm text-slate-200 font-medium mb-1">
                                            Two-Factor Authentication
                                        </p>
                                        <p className="text-xs text-slate-400 mb-3">
                                            Add an extra layer of security to your account
                                        </p>
                                        <button className="px-4 py-2 bg-slate-800/50 text-slate-200 rounded-xl text-xs hover:bg-slate-700/50 transition-colors">
                                            Enable 2FA
                                        </button>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-800/30">
                                        <p className="text-sm text-slate-200 font-medium mb-1">
                                            Active Sessions
                                        </p>
                                        <p className="text-xs text-slate-400 mb-3">
                                            Manage your active login sessions
                                        </p>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-slate-300">
                                                    Current session (Chrome, macOS)
                                                </span>
                                                <span className="text-emerald-500">Active</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "api" && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-slate-100">API Keys</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            OpenCode / DeepSeek API Key
                                        </label>
                                        <input
                                            type="password"
                                            value={settings.apiKey}
                                            onChange={(e) =>
                                                setSettings({ ...settings, apiKey: e.target.value })
                                            }
                                            placeholder="Enter your API key"
                                            className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                                        />
                                    </div>
                                    <p className="text-[11px] text-slate-500">
                                        Your API key is used to access AI features like note
                                        analysis and summarization. Never share your API key with
                                        others.
                                    </p>

                                    <div className="p-4 rounded-xl bg-slate-800/30">
                                        <p className="text-sm text-slate-200 font-medium mb-1">
                                            API Usage
                                        </p>
                                        <div className="mt-2">
                                            <div className="flex items-center justify-between text-xs mb-1">
                                                <span className="text-slate-400">
                                                    Requests this month
                                                </span>
                                                <span className="text-slate-300">247 / 1,000</span>
                                            </div>
                                            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-amber-500 rounded-full"
                                                    style={{ width: "24.7%" }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Save Button */}
                        <div className="mt-8 pt-5 border-t border-slate-800/60">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-5 py-2 rounded-xl text-sm font-medium transition-colors"
                            >
                                {saved ? (
                                    <>
                                        <Check className="w-4 h-4" />
                                        Saved!
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Save Changes
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
