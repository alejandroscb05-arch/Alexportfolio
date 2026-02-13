"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Search, Target, Shield } from "lucide-react";

const phases = [
    {
        id: 1,
        step: "01",
        title: "Diagnóstico Situacional",
        icon: Search,
        context: "Iniciamos con una inmersión profunda mediante las herramientas VCO (Valoración de Capacidades Organizacionales) y OCA (Análisis de Capacidades Organizacionales).",
        detail: "Identificamos brechas críticas en 7 dimensiones clave: Gobernanza, Administración, Recursos Humanos, Gestión Financiera, Entrega de Programas, Relaciones Externas y Sostenibilidad.",
        output: "Línea base de salud institucional y mapa de prioridades de fortalecimiento."
    },
    {
        id: 2,
        step: "02",
        title: "Alineación por Resultados",
        icon: Target,
        context: "Implementamos la Gestión por Resultados para el Desarrollo (GpRD) para conectar la misión con la operatividad diaria.",
        detail: "Transformamos la intención en indicadores medibles. Definimos modelos de intervención claros donde cada proceso interno responde directamente a un resultado social esperado.",
        output: "Sistematización del modelo de intervención y transparencia en la rendición de cuentas."
    },
    {
        id: 3,
        step: "03",
        title: "Estructura de Permanencia",
        icon: Shield,
        context: "Construimos el soporte técnico y digital que garantiza la autonomía de la organización.",
        detail: "Diseño de manuales operativos, protocolos de gobernanza e integración de soluciones tecnológicas como Microsoft for Nonprofits para optimizar la gestión de datos.",
        output: "Una institución profesionalizada, capaz de movilizar recursos con eficiencia y escalar su impacto de manera autónoma."
    }
];

export default function FrameworkExplorer() {
    const [activePhase, setActivePhase] = useState(1);

    return (
        <div className="w-full">
            {/* Stepper Navigation */}
            <div className="flex flex-col md:flex-row justify-between mb-12 gap-4">
                {phases.map((phase) => (
                    <button
                        key={phase.id}
                        onClick={() => setActivePhase(phase.id)}
                        className={`flex-1 flex items-center p-4 rounded-xl border transition-all duration-300 group ${activePhase === phase.id
                                ? "bg-surface border-primary/50 shadow-[0_0_15px_rgba(0,206,209,0.15)]"
                                : "bg-white/50 border-transparent hover:border-gray-200"
                            }`}
                    >
                        <div className={`p-3 rounded-full mr-4 transition-colors ${activePhase === phase.id ? "bg-primary/10 text-primary" : "bg-gray-100 text-gray-400 group-hover:text-primary/70"
                            }`}>
                            <phase.icon className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <span className={`text-xs font-bold tracking-wider uppercase block mb-1 ${activePhase === phase.id ? "text-primary" : "text-gray-400"
                                }`}>
                                Fase {phase.step}
                            </span>
                            <span className={`font-medium ${activePhase === phase.id ? "text-heading" : "text-gray-500"
                                }`}>
                                {phase.title}
                            </span>
                        </div>
                    </button>
                ))}
            </div>

            {/* Content Display */}
            <div className="bg-surface rounded-3xl p-8 md:p-12 border border-white shadow-soft relative overflow-hidden min-h-[300px]">
                <AnimatePresence mode="wait">
                    {phases.map((phase) => (
                        activePhase === phase.id && (
                            <motion.div
                                key={phase.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="space-y-8"
                            >
                                <div className="flex flex-col md:flex-row gap-8">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-light text-heading mb-4">{phase.context}</h3>
                                        <p className="text-gray-600 leading-relaxed font-light">
                                            {phase.detail}
                                        </p>
                                    </div>
                                    <div className="w-full md:w-1/3">
                                        <div className="bg-white p-6 rounded-2xl border border-primary/10 h-full">
                                            <span className="text-xs font-bold text-primary tracking-widest uppercase block mb-3">
                                                Resultado Esperado
                                            </span>
                                            <p className="text-sm text-gray-700 font-medium leading-relaxed">
                                                {phase.output}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
