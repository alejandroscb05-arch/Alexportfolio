"use client";

import { motion } from "framer-motion";
import { Users, Activity, MessageCircle, ArrowRight } from "lucide-react";

import ResonanceMap from "@/components/ui/ResonanceMap";
import InteractiveCase from "@/components/ui/InteractiveCase";




export default function HarmonySpace() {
    return (
        <section id="harmony" className="py-24 bg-white relative overflow-hidden">
            {/* Bio-mimetic Background */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg width="100%" height="100%">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-primary text-sm font-medium tracking-widest uppercase block mb-2">Eje 4</span>
                    <h2 className="text-4xl md:text-5xl font-light text-heading mb-4">The Harmony Space</h2>
                    <p className="text-xl text-gray-500 font-light italic">
                        "Dinámica de Grupos y Empatía Estratégica"
                    </p>
                    <p className="mt-8 text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Entiendo que un equipo, al igual que una orquesta, es una <span className="text-primary font-medium">composición viva</span>.
                        <br className="hidden md:block" />
                        Mi rol no es imponer una visión, sino facilitar que cada "instrumento" encuentre su lugar exacto de brillo a través de la Escucha Profunda.
                    </p>
                </motion.div>

                {/* Resonance Map */}
                <div className="mb-32">
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-light text-heading mb-2">The Resonance Map</h3>
                        <p className="text-gray-500 font-light text-sm max-w-2xl mx-auto">
                            Visualizando la interconectividad de los valores humanos en una organización sana.
                        </p>
                    </div>
                    <ResonanceMap />
                </div>

                {/* Methodology & Value Cards */}
                <div className="mb-32">
                    <h3 className="text-2xl font-light text-heading mb-12 text-center">La Metodología: Sintonía de Equipos</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Diagnóstico de Clima",
                                icon: Activity,
                                desc: "Observación participante y análisis de interacciones para entender el pulso emocional e identificar puntos ciegos culturales."
                            },
                            {
                                title: "Facilitación de Diálogos",
                                icon: MessageCircle,
                                desc: "Creación de espacios de seguridad psicológica donde la palabra circule con honestidad para el ajuste creativo."
                            },
                            {
                                title: "Co-construcción Emocional",
                                icon: Users,
                                desc: "Diseño de acuerdos donde cada integrante se reconoce como autor de la evolución grupal."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-surface p-8 rounded-2xl border border-secondary/20 shadow-sm hover:shadow-md transition-shadow group"
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h4 className="text-lg font-medium text-heading mb-3">{item.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed font-light">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Interactive Case */}
                <div>
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-light text-heading mb-2">Interactive Case Study</h3>
                        <p className="text-gray-500 font-light text-sm">Aplica la empatía estratégica para resolver un desafío real.</p>
                    </div>
                    <InteractiveCase />
                </div>

            </div>
        </section>
    );
}


