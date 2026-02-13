"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageSquare, ArrowRight, CheckCircle2, AlertCircle, RefreshCcw } from "lucide-react";

// Stage 1: Initial Context
// Stage 2: Decision
// Stage 3: Outcome

export default function InteractiveCase() {
    const [stage, setStage] = useState<'intro' | 'decision' | 'outcome'>('intro');
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    // Definitive Content: Scenario
    const scenario = {
        title: "Caso: La Resistencia del Equipo de Campo",
        context: "Un equipo de campo veterano muestra resistencia ante la implementación de un nuevo sistema de reporte técnico (VCO). Argumentan que 'les quita tiempo' y que 'la tecnología no entiende la realidad'.",
        goal: "Objetivo: Lograr la adopción del sistema sin romper el clima organizacional.",
        options: [
            {
                id: "A",
                label: "Imposición Institucional",
                text: "Dictar el uso del sistema por decreto, estableciendo sanciones para quienes no cumplan.",
                outcome: {
                    type: "negative",
                    title: "Resistencia Pasiva",
                    desc: "El equipo obedece pero entrega datos de baja calidad. El clima se vuelve hostil y la rotación aumenta.",
                    metrics: { climate: -40, efficiency: -10 }
                }
            },
            {
                id: "B",
                label: "Sesión de Escucha",
                text: "Facilitar una sesión para identificar los miedos reales detrás de la queja 'nos quita tiempo'.",
                outcome: {
                    type: "neutral",
                    title: "Diagnóstico Correcto",
                    desc: "Descubres que el miedo real no es al tiempo, sino a verse 'reemplazados'. Es un buen primer paso, pero falta acción.",
                    metrics: { climate: +20, efficiency: 0 }
                }
            },
            {
                id: "C",
                label: "Co-construcción",
                text: "Nombrar a los líderes de la resistencia como 'co-diseñadores' para adaptar el manual a su realidad.",
                outcome: {
                    type: "positive",
                    title: "Adopción Orgánica",
                    desc: "Al sentirse autores del proceso, transforman su resistencia en liderazgo. El sistema se implementa con mejoras prácticas sugeridas por ellos.",
                    metrics: { climate: +50, efficiency: +30 }
                }
            }
        ]
    };

    const handleOptionSelect = (id: string) => {
        setSelectedOption(id);
        setStage('outcome');
    };

    const resetCase = () => {
        setStage('intro');
        setSelectedOption(null);
    };

    const currentOutcome = selectedOption ? scenario.options.find(o => o.id === selectedOption)?.outcome : null;

    return (
        <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">

            {/* Left Panel: Narrative Context */}
            <div className="w-full md:w-1/3 bg-surface border-r border-gray-100 p-8 flex flex-col">
                <div className="mb-8">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 block">Interactive Case</span>
                    <h3 className="text-xl font-light text-heading leading-tight">{scenario.title}</h3>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex-grow">
                    <p className="text-sm text-gray-600 font-light italic leading-relaxed mb-4">
                        "{scenario.context}"
                    </p>
                    <div className="h-px w-full bg-gray-100 mb-4"></div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                        {scenario.goal}
                    </p>
                </div>

                {/* Metrics Simulator (Visual Feedback) */}
                <div className="space-y-4">
                    <div className="flex justify-between items-end text-xs mb-1">
                        <span className="text-gray-400 font-bold">Clima Grupal</span>
                        <span className={`font-mono ${currentOutcome ? (currentOutcome.metrics.climate > 0 ? 'text-emerald-500' : 'text-red-500') : 'text-gray-300'}`}>
                            {currentOutcome ? (currentOutcome.metrics.climate > 0 ? '+' : '') + currentOutcome.metrics.climate + '%' : '--'}
                        </span>
                    </div>
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className={`h-full ${currentOutcome && currentOutcome.metrics.climate < 0 ? 'bg-red-400' : 'bg-primary'}`}
                            initial={{ width: "50%" }}
                            animate={{ width: currentOutcome ? `${50 + (currentOutcome.metrics.climate / 2)}%` : "50%" }}
                        />
                    </div>

                    <div className="flex justify-between items-end text-xs mb-1">
                        <span className="text-gray-400 font-bold">Eficiencia Técnica</span>
                        <span className={`font-mono ${currentOutcome ? (currentOutcome.metrics.efficiency > 0 ? 'text-emerald-500' : 'text-red-500') : 'text-gray-300'}`}>
                            {currentOutcome ? (currentOutcome.metrics.efficiency > 0 ? '+' : '') + currentOutcome.metrics.efficiency + '%' : '--'}
                        </span>
                    </div>
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className={`h-full ${currentOutcome && currentOutcome.metrics.efficiency < 0 ? 'bg-red-400' : 'bg-emerald-400'}`}
                            initial={{ width: "50%" }}
                            animate={{ width: currentOutcome ? `${50 + (currentOutcome.metrics.efficiency / 2)}%` : "50%" }}
                        />
                    </div>
                </div>
            </div>

            {/* Right Panel: Interaction Area */}
            <div className="w-full md:w-2/3 p-8 relative bg-dot-pattern">
                <AnimatePresence mode="wait">

                    {stage === 'intro' && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="h-full flex flex-col justify-center"
                        >
                            <h4 className="text-lg font-medium text-heading mb-6">¿Qué enfoque aplicarías?</h4>
                            <div className="space-y-4">
                                {scenario.options.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleOptionSelect(option.id)}
                                        className="w-full text-left bg-white p-5 rounded-xl border border-gray-200 hover:border-primary/50 hover:shadow-md transition-all duration-300 group"
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-bold text-gray-700 group-hover:text-primary transition-colors text-sm">{option.label}</span>
                                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                                        </div>
                                        <p className="text-sm text-gray-500 font-light">{option.text}</p>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {stage === 'outcome' && currentOutcome && (
                        <motion.div
                            key="outcome"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="h-full flex flex-col justify-center items-center text-center"
                        >
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-sm ${currentOutcome.type === 'positive' ? 'bg-emerald-100 text-emerald-600' :
                                    currentOutcome.type === 'negative' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                                }`}>
                                {currentOutcome.type === 'positive' ? <CheckCircle2 className="w-8 h-8" /> :
                                    currentOutcome.type === 'negative' ? <AlertCircle className="w-8 h-8" /> : <MessageSquare className="w-8 h-8" />}
                            </div>

                            <h4 className="text-2xl font-light text-heading mb-2">{currentOutcome.title}</h4>
                            <p className="text-gray-600 max-w-md mx-auto leading-relaxed mb-8">
                                {currentOutcome.desc}
                            </p>

                            {currentOutcome.type === 'positive' && (
                                <div className="bg-primary/5 border border-primary/20 px-6 py-4 rounded-xl mb-8 max-w-sm">
                                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-1">Arquitectura Humana</span>
                                    <p className="text-xs text-gray-600 italic">"La resistencia no es un bloqueo, es información sobre una necesidad no atendida."</p>
                                </div>
                            )}

                            <button
                                onClick={resetCase}
                                className="flex items-center gap-2 text-primary font-bold text-sm hover:underline"
                            >
                                <RefreshCcw className="w-4 h-4" />
                                Probar otro enfoque
                            </button>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>

        </div>
    );
}
