"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ArrowRight, LayoutTemplate, Smartphone, FileText, MousePointer2 } from "lucide-react";

// Categorías y Filtros
const categories = [
    { id: "all", label: "Todos" },
    { id: "branding", label: "Branding" },
    { id: "digital", label: "Digital" },
    { id: "strategy", label: "Estrategia" }
];

// Piezas de Exhibición (Definitive Content)
const items = [
    {
        id: 1,
        category: "branding",
        title: "Guía de Estilo Nexus",
        subtitle: "Sistema Visual Coherente",
        icon: LayoutTemplate,
        imageColor: "bg-gray-100", // Placeholder for actual image
        description: "Definición de sistemas visuales que garantizan la coherencia de marca en todos los puntos de contacto institucionales. Más que un manual, es una herramienta de gobernanza visual.",
        tags: ["Identidad", "Sistemas", "Gobernanza"]
    },
    {
        id: 2,
        category: "digital",
        title: "Interfaz de Newsletter",
        subtitle: "Arquitectura de Conversión",
        icon: Smartphone,
        imageColor: "bg-gray-50",
        description: "Arquitectura de información diseñada para convertir la empatía del usuario en acción directa y compromiso. Cada píxel responde a una intención estratégica de movilización.",
        tags: ["UX/UI", "Email Marketing", "Conversión"]
    },
    {
        id: 3,
        category: "strategy",
        title: "Reporte de Impacto GpRD",
        subtitle: "Visualización de Datos",
        icon: FileText,
        imageColor: "bg-primary/5",
        description: "Visualización de indicadores complejos (KPIs) mediante infografías que mantienen el pulso humano y la transparencia. Hacemos que el dato 'duro' cuente una historia humana.",
        tags: ["Data Viz", "Transparencia", "Impacto"]
    }
];

export default function MoodboardGrid() {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedItem, setSelectedItem] = useState<typeof items[0] | null>(null);

    const filteredItems = selectedCategory === "all"
        ? items
        : items.filter(item => item.category === selectedCategory);

    return (
        <div className="w-full">

            {/* Filter Bar */}
            <div className="flex justify-center mb-12">
                <div className="inline-flex bg-gray-100/50 p-1.5 rounded-full backdrop-blur-sm">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-6 py-2 rounded-full text-xs font-bold transition-all duration-300 ${selectedCategory === cat.id
                                    ? "bg-white text-primary shadow-sm"
                                    : "text-gray-400 hover:text-gray-600"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Masonry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            whileHover={{ y: -5 }}
                            onClick={() => setSelectedItem(item)}
                            className="group cursor-pointer"
                        >
                            <div className={`aspect-[4/3] rounded-2xl overflow-hidden relative mb-4 border border-gray-100 shadow-sm transition-all duration-300 group-hover:shadow-md ${item.imageColor}`}>
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="bg-white p-3 rounded-full shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                                        <ArrowRight className="w-5 h-5 text-primary" />
                                    </div>
                                </div>

                                {/* Placeholder Content/Icon */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-300 group-hover:text-primary/50 transition-colors">
                                    <item.icon className="w-16 h-16 mb-4 opacity-50" />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-medium text-heading group-hover:text-primary transition-colors">{item.title}</h3>
                                <p className="text-sm text-gray-500 font-light">{item.subtitle}</p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedItem && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedItem(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />

                        <motion.div
                            layoutId={`item-${selectedItem.id}`}
                            className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative z-10"
                        >
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full transition-colors z-20"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>

                            <div className="flex flex-col md:flex-row h-[500px]">
                                {/* Visual Side */}
                                <div className={`w-full md:w-1/2 ${selectedItem.imageColor} flex items-center justify-center p-12`}>
                                    <selectedItem.icon className="w-32 h-32 text-primary/20" />
                                </div>

                                {/* Content Side */}
                                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                                    <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4">{
                                        categories.find(c => c.id === selectedItem.category)?.label
                                    }</span>

                                    <h2 className="text-3xl font-light text-heading mb-6">{selectedItem.title}</h2>

                                    <div className="prose prose-sm text-gray-600 font-light leading-relaxed mb-8">
                                        <p>{selectedItem.description}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {selectedItem.tags.map((tag) => (
                                            <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded-full border border-gray-100">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
