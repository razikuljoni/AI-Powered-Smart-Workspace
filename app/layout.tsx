import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Sidebar from "./components/Sidebar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "AI-Powered Smart Workspace",
    description: "A comprehensive productivity hub with AI insights",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="flex min-h-screen bg-slate-950">
                    <Sidebar />

                    <main className="flex-1 ml-55 p-6">{children}</main>
                </div>
            </body>
        </html>
    );
}
