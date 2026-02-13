"use client";

import { motion } from "framer-motion";

import FrameworkExplorer from "@/components/ui/FrameworkExplorer";
import NineBoxGrid from "@/components/ui/NineBoxGrid";

export default function SystemsGrid() {
    const valueCards = [
        {
            title: "Fortalecimiento Institucional",
            text: "Ejecución de modelos de desarrollo para 17 instituciones, transformando procesos dispersos en estructuras sistematizadas que optimizan la movilización de recursos."
        },
        {
            title: "Liderazgo de Redes",
            text: "Coordinación de una red estratégica de 50 aliados (100 integrantes), facilitando la transición hacia un modelo de colaboración horizontal y aprendizaje mutuo."
        },
        {
            title: "Sostenibilidad Operativa",
            text: "Diseño de manuales de identidad, gobernanza y procesos de procuración, integrando soluciones tecnológicas como Microsoft for Nonprofits para garantizar la autonomía institucional."
        }
    ];

    return (
        <section id="systems" className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-primary text-sm font-medium tracking-widest uppercase block mb-2">Eje 2</span>
                    <h2 className="text-4xl md:text-5xl font-light text-heading mb-4">The Systems Lab</h2>
                    <p className="text-xl text-gray-500 font-light italic">
                        "Arquitectura de Sistemas y Desarrollo Organizacional"
                    </p>
                    <p className="mt-8 text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        La arquitectura de una organización es el espacio donde el <span className="text-primary font-medium">rigor del dato</span> encuentra su <span className="text-primary font-medium">propósito humano</span>.
                        <br className="hidden md:block" />
                        Entiendo las organizaciones como sistemas vivos donde el dato actúa como el sistema nervioso. Mi labor es diseñar y ejecutar el camino hacia una sostenibilidad con sentido, donde la precisión de los sistemas potencie, y nunca limite, el talento de quienes los operan.
                    </p>
                </motion.div>

                {/* Methodology: Framework Explorer */}
                <div className="mb-32">
                    <h3 className="text-2xl font-light text-heading mb-8 text-center md:text-left">La Metodología: Diagnóstico y Estrategia</h3>
                    <FrameworkExplorer />
                </div>

                {/* Talent Matrix: 9-Box Grid */}
                <div className="mb-32">
                    <h3 className="text-2xl font-light text-heading mb-8 text-center md:text-left">Interactive 9-Box Grid</h3>
                    <NineBoxGrid />
                </div>

                {/* Value Cards: Experience */}
                <div>
                    <h3 className="text-2xl font-light text-heading mb-12 text-center">El Valor de la Experiencia</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {valueCards.map((card, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-surface p-8 rounded-2xl border border-secondary/20 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <h4 className="text-lg font-medium text-heading mb-4 text-primary">{card.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed font-light">
                                    {card.text}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
