"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const matrixData = [
    // Top Row (High Potential)
    { id: 7, potential: "Alto", performance: "Bajo", type: "Diamante en Bruto", label: "Talento con alta capacidad pero desalineado.", strategy: "Reubicación estratégica o identificación de barreras operativas.", color: "bg-purple-50 text-purple-700 border-purple-200" },
    { id: 8, potential: "Alto", performance: "Medio", type: "Estrella en Crecimiento", label: "Perfiles con gran proyección.", strategy: "Mentoría específica y expansión de responsabilidades.", color: "bg-cyan-50 text-cyan-700 border-cyan-200" },
    { id: 9, potential: "Alto", performance: "Alto", type: "Talento Estrella", label: "Referentes institucionales y futuros líderes.", strategy: "Plan de sucesión y retos de alta complejidad.", color: "bg-primary/10 text-primary border-primary" },

    // Middle Row (Moderate Potential)
    { id: 4, potential: "Medio", performance: "Bajo", type: "En Desarrollo", label: "Colaboradores con potencial que necesitan refuerzo.", strategy: "Plan de capacitación intensivo y seguimiento cercano.", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
    { id: 5, potential: "Medio", performance: "Medio", type: "Jugador Clave", label: "Núcleo operativo que mantiene la estabilidad.", strategy: "Desarrollo continuo y programas de motivación y clima.", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { id: 6, potential: "Medio", performance: "Alto", type: "Profesional de Alto Impacto", label: "Ejecutores excepcionales en su techo actual.", strategy: "Reconocimiento y roles de facilitación técnica hacia otros.", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },

    // Bottom Row (Low Potential)
    { id: 1, potential: "Bajo", performance: "Bajo", type: "Talento en Riesgo", label: "Desalineación total con cultura o competencias.", strategy: "Diagnóstico de causas raíz y plan de salida o reasignación.", color: "bg-red-50 text-red-700 border-red-200" },
    { id: 2, potential: "Bajo", performance: "Medio", type: "Columna Vertebral", label: "Cumplen con lo esperado de forma constante.", strategy: "Mantener la sintonía emocional y asegurar claridad en procesos.", color: "bg-orange-50 text-orange-700 border-orange-200" },
    { id: 3, potential: "Bajo", performance: "Alto", type: "Especialista Experto", label: "Expertos en su nicho, sin deseo de liderar.", strategy: "Preservar su conocimiento y evitar el burnout.", color: "bg-green-50 text-green-700 border-green-200" },
];

export default function NineBoxGrid() {
    const [activeBox, setActiveBox] = useState<number | null>(null);

    const activeData = matrixData.find(d => d.id === activeBox);

    return (
        <div className="flex flex-col lg:flex-row items-stretch gap-12">

            {/* Grid Container */}
            <div className="w-full lg:w-1/2 relative">
                {/* Axis Labels */}
                <div className="absolute -left-12 md:-left-16 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-bold tracking-[0.25em] text-primary/80 uppercase">
                    Potencial
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-[0.25em] text-primary/80 uppercase">
                    Desempeño
                </div>

                <div className="grid grid-cols-3 gap-2 aspect-square bg-gray-50 p-2 rounded-2xl border border-gray-100">
                    {matrixData.map((box) => (
                        <motion.button
                            key={box.id}
                            onClick={() => setActiveBox(box.id)}
                            whileHover={{ scale: 0.98 }}
                            whileTap={{ scale: 0.95 }}
                            className={`rounded-xl flex flex-col items-center justify-center p-2 transition-all duration-300 border ${activeBox === box.id
                                ? "ring-2 ring-primary ring-offset-2 z-10 shadow-lg " + box.color
                                : "bg-white hover:bg-primary/5 border-primary/20 text-primary/40 hover:text-primary/60 shadow-sm"
                                }`}
                        >
                            {/* Visual Indicator for empty state */}
                            <div className={`w-2 h-2 rounded-full mb-2 ${activeBox === box.id ? "bg-current opacity-50" : "bg-primary/20"
                                }`} />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-center leading-tight">
                                {activeBox === box.id ? box.type : ""}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Info Panel */}
            <div className="w-full lg:w-1/2">
                <div className="h-full bg-surface rounded-3xl p-8 border border-white shadow-soft flex flex-col justify-center min-h-[300px]">
                    <AnimatePresence mode="wait">
                        {activeBox ? (
                            <motion.div
                                key={activeBox}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${activeData?.color.split(' ')[0]} ${activeData?.color.split(' ')[1]}`}>
                                    {activeData?.type}
                                </span>
                                <h3 className="text-2xl font-medium text-heading mb-2">Perfil</h3>
                                <p className="text-gray-600 leading-relaxed mb-6 font-light">
                                    {activeData?.label}
                                </p>

                                <div className="border-t border-gray-200 pt-6">
                                    <h4 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Estrategia de Arquitectura Humana</h4>
                                    <p className="text-gray-700 font-medium">
                                        {activeData?.strategy}
                                    </p>
                                </div>

                                <div className="mt-8 flex gap-4 text-xs text-gray-400 font-mono">
                                    <div>Potencial: <span className="text-gray-600">{activeData?.potential}</span></div>
                                    <div>Desempeño: <span className="text-gray-600">{activeData?.performance}</span></div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center p-8 opacity-40"
                            >
                                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse" />
                                <p className="text-lg text-gray-400 font-light">Selecciona un cuadrante de la matriz para ver el análisis de talento.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
