"use client";

import { motion } from "framer-motion";
import { Scan, Palette, Eye } from "lucide-react";

import NexusSlider from "@/components/ui/NexusSlider";
import MoodboardGrid from "@/components/ui/MoodboardGrid";

export default function NarrativeStudio() {
    return (
        <section id="narrative" className="py-24 bg-surface relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-primary text-sm font-medium tracking-widest uppercase block mb-2">Eje 3</span>
                    <h2 className="text-4xl md:text-5xl font-light text-heading mb-4">The Narrative Studio</h2>
                    <p className="text-xl text-gray-500 font-light italic">
                        "Diseño, Comunicación y la Estética del Propósito"
                    </p>
                    <p className="mt-8 text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Para mí, el diseño es la <span className="text-primary font-medium">materialización de la identidad organizacional</span>.
                        <br className="hidden md:block" />
                        Entiendo la estrategia narrativa como una coreografía de significados donde el ritmo y la armonía se traducen en composición, color y mensaje. En el sector social, el diseño no es un adorno; es el puente que permite que una causa sea vista, comprendida y abrazada.
                    </p>
                </motion.div>

                {/* Nexus Identity Slider */}
                <div className="mb-32">
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-light text-heading mb-2">Nexus Identity Project</h3>
                        <p className="text-gray-500 font-light text-sm max-w-2xl mx-auto">
                            Un ejercicio de renovación visual que demuestra mi metodología para encontrar "el latido" de una marca y revitalizar su posicionamiento.
                        </p>
                    </div>
                    <NexusSlider />
                </div>

                {/* Methodology & Value */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
                    <div>
                        <h3 className="text-2xl font-light text-heading mb-6">La Metodología: Diseño Centrado en el Humano</h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Eye className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-heading mb-1">Escucha Estética</h4>
                                    <p className="text-sm text-gray-600 font-light leading-relaxed">Identifico los símbolos y valores que resuenan con la historia de la organización para asegurar una identidad con alma.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Palette className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-heading mb-1">Storytelling Estratégico</h4>
                                    <p className="text-sm text-gray-600 font-light leading-relaxed">Creación de contenidos que humanizan el dato técnico, transformando indicadores en narrativas que inspiran empatía.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Scan className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-heading mb-1">Ecosistemas Digitales</h4>
                                    <p className="text-sm text-gray-600 font-light leading-relaxed">Construcción de una presencia en línea limpia y accesible, utilizando la tecnología para reflejar profesionalismo.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-0"></div>
                        <h3 className="text-2xl font-light text-heading mb-6 relative z-10">El Valor de la Experiencia</h3>
                        <div className="space-y-6 relative z-10">
                            <div>
                                <h4 className="text-primary font-medium mb-1 text-sm uppercase tracking-wide">Sistematización</h4>
                                <p className="text-gray-600 text-sm font-light">Transformación de procesos de comunicación dispersos en estrategias coherentes y sostenibles.</p>
                            </div>
                            <div>
                                <h4 className="text-primary font-medium mb-1 text-sm uppercase tracking-wide">Integración Creativa</h4>
                                <p className="text-gray-600 text-sm font-light">Gestión integral de marca con Adobe Suite, desde el branding hasta la pauta digital.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Moodboard Grid */}
                <div>
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-light text-heading mb-2">Moodboard de Resonancia</h3>
                        <p className="text-gray-500 font-light text-sm">Galería de activos visuales donde la estética soporta la estrategia.</p>
                    </div>
                    <MoodboardGrid />
                </div>

            </div>
        </section>
    );
}
