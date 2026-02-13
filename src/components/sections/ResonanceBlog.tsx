"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";

const articles = [
    {
        id: 1,
        title: "Arquitectura Humana: El punto de retorno",
        category: "Filosofía Organizacional",
        synopsis: "¿En qué momento la eficiencia dejó de ser humana? Las organizaciones no son máquinas que requieren mantenimiento, sino ecosistemas vivos que requieren sintonía. Diseñamos estructuras que utilizan el pulso de las personas como motor.",
        link: "#"
    },
    {
        id: 2,
        title: "El Consultor como Artesano",
        category: "Maker Mindset",
        synopsis: "La 'Mentalidad Maker' aplicada al Desarrollo Organizacional. Rompiendo con las soluciones de estante; el consultor debe actuar como un productor musical, cuidando cada frecuencia técnica para transmitir una emoción clara.",
        link: "#"
    },
    {
        id: 3,
        title: "Facilitar no es Mandar",
        category: "Liderazgo",
        synopsis: "El Arte de la Escucha Profunda. Transformar la resistencia en co-construcción mediante la habilidad de detectar lo que no se dice en las reuniones para armonizar voluntades y potenciar el talento.",
        link: "#"
    }
];

export default function ResonanceBlog() {
    return (
        <section id="blog" className="py-24 bg-surface relative">
            <div className="max-w-6xl mx-auto px-4">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <span className="text-primary text-sm font-medium tracking-widest uppercase block mb-2">Eje 6</span>
                        <h2 className="text-4xl md:text-5xl font-light text-heading mb-4">Notas de Resonancia</h2>
                        <p className="text-xl text-gray-500 font-light italic mb-4">
                            "Thought Leadership"
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Reflexiones sobre la intersección entre sistemas, personas y creación. Una mirada profunda a la filosofía que sostiene mi práctica profesional.
                        </p>
                    </motion.div>

                    <motion.button
                        whileHover={{ x: 5 }}
                        className="hidden md:flex items-center space-x-2 text-primary font-medium hover:text-primary/80 transition-colors"
                    >
                        <span>Ver todas las notas</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((article, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10 flex flex-col h-full"
                        >
                            <div className="mb-6">
                                <span className="inline-block px-3 py-1 rounded-full bg-surface text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                    {article.category}
                                </span>
                                <h3 className="text-2xl font-light text-heading mb-3 group-hover:text-primary transition-colors leading-tight">
                                    {article.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                                    {article.synopsis}
                                </p>
                            </div>

                            <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                                <span className="text-xs text-gray-400 font-mono">Lectura de 5 min</span>
                                <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                    <BookOpen className="w-4 h-4" />
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <button className="text-primary font-medium flex items-center justify-center space-x-2 w-full py-4 border border-primary/20 rounded-xl hover:bg-primary/5">
                        <span>Ver todas las notas</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

            </div>
        </section>
    );
}
