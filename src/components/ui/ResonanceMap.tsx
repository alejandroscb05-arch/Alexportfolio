"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Info, GripHorizontal, Shield, Target, TrendingUp, Activity, MessageCircle } from "lucide-react";

// Initial Node Data (Updated with User Content)
const initialNodes = [
    {
        id: "central",
        label: "Arquitectura de Confianza",
        x: 50, y: 50,
        type: "core",
        icon: Activity,
        description: "Es la convicción compartida de que las intenciones de los demás son buenas y no hay necesidad de actuar a la defensiva. Es el suelo firme sobre el cual se construye cualquier sistema operativo.",
        impact: "Cohesión"
    },
    {
        id: "listening",
        label: "Escucha Profunda",
        x: 20, y: 30,
        type: "peripheral",
        icon: MessageCircle,
        description: "La capacidad de oír más allá del discurso explícito, captando tonos, silencios y necesidades no verbalizadas. Permite que la información real circule sin los filtros del miedo o la jerarquía.",
        impact: "Fluidez"
    },
    {
        id: "safety",
        label: "Seguridad Psicológica",
        x: 80, y: 30,
        type: "peripheral",
        icon: Shield,
        description: "Un entorno donde los miembros del equipo se sienten seguros para correr riesgos interpersonales. Es el permiso implícito para fallar, preguntar y proponer sin temor a ser juzgado o castigado.",
        impact: "Resiliencia"
    },
    {
        id: "purpose",
        label: "Propósito Compartido",
        x: 20, y: 70,
        type: "peripheral",
        icon: Target,
        description: "El \"Para Qué\" que trasciende las tareas individuales. Es el vector que alinea la energía de personas diversas hacia un objetivo común que consideran valioso y trascendente.",
        impact: "Dirección"
    },
    {
        id: "results",
        label: "Resultados",
        x: 80, y: 70,
        type: "peripheral",
        icon: TrendingUp,
        description: "La materialización técnica de la sintonía. Son indicadores sociales y operativos que demuestran que la organización no solo está sana, sino que es efectiva y sostenible.",
        impact: "Trascendencia"
    },
];

const initialConnections = [
    // A. El Ciclo de Resonancia Primario (The Main Loop)
    {
        from: "central", to: "listening",
        type: "primary",
        story: "La confianza abre el canal; la escucha lo utiliza para mover información sin filtros (Fluidez)."
    },
    {
        from: "listening", to: "safety",
        type: "primary",
        story: "Validar la voz del otro crea el entorno biológico necesario para la Resiliencia."
    },
    {
        from: "safety", to: "purpose",
        type: "primary",
        story: "Al sentirse a salvo, el individuo se abre a un objetivo que trasciende su propio ego (Dirección)."
    },
    {
        from: "purpose", to: "results",
        type: "primary",
        story: "El propósito enfoca la energía hacia indicadores de éxito concretos (Impacto)."
    },
    {
        from: "results", to: "central",
        type: "primary",
        story: "El éxito compartido consolida la creencia en el equipo, cerrando el ciclo con mayor Cohesión."
    },

    // B. Conexiones de Refuerzo (Sinergias Transversales)
    {
        from: "central", to: "safety",
        type: "synergy",
        story: "Sin confianza no hay seguridad, y sin pruebas de seguridad (poder fallar), la confianza nunca se profundiza."
    },
    {
        from: "listening", to: "purpose",
        type: "synergy",
        story: "Escuchar activamente permite que el propósito no sea una imposición, sino una construcción colectiva que resuena con todos."
    },
    {
        from: "safety", to: "results",
        type: "synergy",
        story: "La seguridad psicológica es el motor técnico que permite los resultados excepcionales al eliminar el miedo al error."
    },
    {
        from: "central", to: "results",
        type: "synergy",
        story: "La transparencia en los logros fortalece la integridad del sistema, permitiendo que la confianza se base en hechos y no solo en intenciones."
    }
];

// Color Constants
const COLORS = {
    outgoing: "#00CED1", // Cyan (From)
    incoming: "#8B5CF6", // Violet (To)
    inactive: "#e2e8f0"
};

export default function ResonanceMap() {
    const [nodes, setNodes] = useState(initialNodes);
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [activeNode, setActiveNode] = useState<string | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Global drag handlers
    useEffect(() => {
        const handlePointerMove = (e: PointerEvent) => {
            if (!draggingId || !containerRef.current) return;
            e.preventDefault();

            const rect = containerRef.current.getBoundingClientRect();
            const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
            const yPercent = ((e.clientY - rect.top) / rect.height) * 100;

            const clampedX = Math.max(5, Math.min(95, xPercent));
            const clampedY = Math.max(5, Math.min(95, yPercent));

            setNodes(prev => prev.map(n => n.id === draggingId ? { ...n, x: clampedX, y: clampedY } : n));
        };

        const handlePointerUp = () => {
            setDraggingId(null);
        };

        if (draggingId) {
            window.addEventListener("pointermove", handlePointerMove);
            window.addEventListener("pointerup", handlePointerUp);
        }

        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
        };
    }, [draggingId]);

    const activeNodeData = nodes.find(n => n.id === activeNode);

    // Filter connections related to the active node that have a story
    const activeConnections = activeNode
        ? initialConnections.filter(c => (c.from === activeNode || c.to === activeNode) && c.story)
        : [];

    return (
        <div className="w-full relative h-[750px] md:h-[800px] bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden flex flex-col md:flex-row select-none">

            {/* Interactive Graph Area */}
            <div
                ref={containerRef}
                className="w-full md:w-2/3 h-full relative bg-white overflow-hidden touch-none"
                onClick={() => setActiveNode(null)} // Click outside to clear selection
            >

                {/* Connections (Dynamic) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        {/* Define gradients for each flow type if needed, or stick to solid colors for clarity */}
                    </defs>
                    {initialConnections.map((conn, i) => {
                        const fromNode = nodes.find(n => n.id === conn.from);
                        const toNode = nodes.find(n => n.id === conn.to);
                        if (!fromNode || !toNode) return null;

                        const isPrimary = conn.type === "primary";

                        let strokeColor = COLORS.inactive;
                        let opacity = 0.3;
                        let isDashed = false; // Always solid for cleaner look
                        let strokeWidth = 0.2;

                        if (!activeNode) {
                            // Default State: Show all flows uniformly (Simple Network)
                            strokeColor = COLORS.outgoing;
                            opacity = 0.2;
                            strokeWidth = 0.5;
                        } else {
                            // Active State: Highlight connected flows
                            if (activeNode === conn.from) {
                                // Outgoing
                                strokeColor = COLORS.outgoing;
                                opacity = 1;
                                strokeWidth = 0.8;
                            } else if (activeNode === conn.to) {
                                // Incoming
                                strokeColor = COLORS.incoming;
                                opacity = 1;
                                strokeWidth = 0.8;
                            } else {
                                // Unrelated
                                opacity = 0.1;
                            }
                        }

                        // Determine if we should animate (active or default state)
                        const shouldAnimate = !activeNode || (activeNode === conn.from || activeNode === conn.to);

                        return (
                            <g key={i} style={{ opacity }}>
                                <motion.line
                                    x1={fromNode.x}
                                    y1={fromNode.y}
                                    x2={toNode.x}
                                    y2={toNode.y}
                                    stroke={strokeColor}
                                    strokeWidth={strokeWidth}
                                    strokeDasharray="none"
                                    vectorEffect="non-scaling-stroke"
                                />
                                {shouldAnimate && (
                                    <circle r={isPrimary ? "0.6" : "0.4"} fill={strokeColor}>
                                        <animateMotion
                                            dur={`${isPrimary ? 3 : 6 + i}s`} // Primary faster
                                            repeatCount="indefinite"
                                            path={`M${fromNode.x},${fromNode.y} L${toNode.x},${toNode.y}`}
                                        />
                                    </circle>
                                )}
                            </g>
                        );
                    })}
                </svg>

                {/* Nodes with Stitch Styling */}
                {nodes.map((node) => {
                    const isActive = activeNode === node.id;
                    const isCore = node.type === 'core';

                    return (
                        <div
                            key={node.id}
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveNode(node.id);
                            }}
                            onPointerDown={(e) => {
                                e.stopPropagation();
                                setDraggingId(node.id);
                                setActiveNode(node.id);
                            }}
                            className={`absolute flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-20 cursor-grab active:cursor-grabbing`}
                            style={{
                                left: `${node.x}%`,
                                top: `${node.y}%`,
                            }}
                        >
                            {/* Glass Card / Node Glow */}
                            <motion.div
                                animate={{ scale: draggingId === node.id ? 1.1 : 1 }}
                                className={`
                                    relative flex items-center justify-center rounded-full transition-all duration-300 backdrop-blur-md
                                    ${isCore ? 'w-24 h-24 border-4' : 'w-16 h-16 border-2'}
                                    ${isActive
                                        ? 'bg-white border-primary shadow-[0_0_40px_rgba(0,206,209,0.3)]'
                                        : 'bg-white/80 border-primary/30 hover:border-primary/60 shadow-lg'}
                                `}
                            >
                                <node.icon
                                    className={`
                                        ${isCore ? 'w-8 h-8' : 'w-6 h-6'}
                                        ${isActive ? 'text-primary' : 'text-primary/70'}
                                    `}
                                />

                                {/* Pulse Effect for Core */}
                                {isCore && (
                                    <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping -z-10" />
                                )}
                            </motion.div>

                            {/* Label */}
                            <span className={`
                                mt-3 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full
                                transition-all duration-300 select-none whitespace-nowrap
                                ${isActive
                                    ? 'text-primary bg-primary/5 border border-primary/10'
                                    : 'text-gray-400 bg-white/50 border border-transparent'}
                            `}>
                                {node.label}
                            </span>
                        </div>
                    );
                })}



            </div>

            {/* Insight Panel */}
            <div className="w-full md:w-1/3 h-auto md:h-full border-t md:border-t-0 md:border-l border-gray-100 bg-surface/50 flex flex-col relative z-30 overflow-y-auto custom-scrollbar">
                <div className="p-8 pb-4">
                    <div className="absolute top-6 right-6">
                        <Info className="w-5 h-5 text-gray-300" />
                    </div>

                    <AnimatePresence mode="wait">
                        {activeNodeData ? (
                            <motion.div
                                key={activeNodeData.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Nodo Seleccionado</span>
                                    <h3 className="text-3xl font-light text-heading mb-2 leading-tight">{activeNodeData.label}</h3>
                                    <div className="w-12 h-1 bg-primary rounded-full" />
                                </div>

                                <p className="text-gray-600 font-light leading-relaxed text-sm">
                                    {activeNodeData.description}
                                </p>

                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Impacto en el Sistema</span>
                                    <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold uppercase tracking-wide text-primary shadow-sm inline-block">
                                        {(activeNodeData as any).impact}
                                    </span>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center opacity-60 mt-12"
                            >
                                <div className="w-20 h-20 bg-white rounded-full mx-auto mb-6 flex items-center justify-center border border-gray-100 shadow-sm">
                                    <GripHorizontal className="w-8 h-8 text-gray-300" />
                                </div>
                                <p className="text-sm font-light text-gray-500">
                                    Selecciona un nodo para explorar su definición e impacto en la red.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Connection Storytelling Section */}
                <AnimatePresence>
                    {activeNodeData && activeConnections.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="flex-1 bg-white/50 border-t border-gray-100 p-8 pt-6"
                        >
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-4">Flujo de Energía (Conexiones)</span>
                            <div className="space-y-6">
                                {activeConnections.map((conn, idx) => {
                                    const isSource = conn.from === activeNodeData.id;
                                    const otherNodeId = isSource ? conn.to : conn.from;
                                    const otherNode = nodes.find(n => n.id === otherNodeId);

                                    // Determine Line Color based on 2-way logic (From/To)
                                    const lineColor = isSource ? COLORS.outgoing : COLORS.incoming;

                                    return (
                                        <div
                                            key={idx}
                                            className="group relative pl-4 border-l-2 transition-colors duration-300"
                                            style={{ borderColor: lineColor }}
                                        >
                                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                <span
                                                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                                                    style={{
                                                        backgroundColor: `${lineColor}15`,
                                                        color: lineColor,
                                                    }}
                                                >
                                                    {isSource ? 'Hacia' : 'Desde'}
                                                </span>

                                                <span className="text-xs font-bold uppercase text-gray-600">
                                                    {otherNode?.label}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-600 font-light leading-relaxed">
                                                {conn.story}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
}
