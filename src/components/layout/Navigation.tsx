"use client";

import { motion } from "framer-motion";
import { Home, Lightbulb, Users, Box, PenTool, Heart, Music, BookOpen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { name: "Manifiesto", href: "#manifesto", icon: Home },
    { name: "Mentorship", href: "#mentorship", icon: Users },
    { name: "Systems", href: "#systems", icon: Box },
    { name: "Narrative", href: "#narrative", icon: PenTool },
    { name: "Harmony", href: "#harmony", icon: Heart },
    { name: "Sound & Vision", href: "#sound-vision", icon: Music },
    { name: "Resonance", href: "#blog", icon: BookOpen },
];

export default function Navigation() {
    const pathname = usePathname();

    return (
        <motion.nav
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        >
            <div className="glass px-6 py-3 rounded-full shadow-soft flex items-center space-x-6 border border-white/40">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative group flex flex-col items-center justify-center p-2 rounded-full transition-all duration-300 hover:text-primary"
                        >
                            <Icon
                                className={`w-5 h-5 transition-colors duration-300 ${isActive ? "text-primary" : "text-gray-500 group-hover:text-primary"
                                    }`}
                            />
                            <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform duration-200 bg-black/80 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none">
                                {item.name}
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </div>
        </motion.nav>
    );
}
