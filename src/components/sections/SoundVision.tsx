"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mic, Sliders, Music, PenTool, Play, Pause } from "lucide-react";

const tracks = [
    { id: 1, title: "Grabación", icon: Mic, role: "Capturar la esencia", desc: "El arte de registrar lo auténtico sin distorsión." },
    { id: 2, title: "Mezcla", icon: Sliders, role: "Equilibrar frecuencias", desc: "Armonizar voces disonantes en una sola narrativa." },
    { id: 3, title: "Composición", icon: PenTool, role: "Estructurar la idea", desc: "Dar forma y lógica a la inspiración creativa." },
    { id: 4, title: "Interpretación", icon: Music, role: "Ejecutar con alma", desc: "La técnica al servicio de la emoción." },
];

export default function SoundVision() {
    const [activeTrack, setActiveTrack] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section id="sound-vision" className="py-24 bg-surface relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-primary/5 to-transparent pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-primary text-sm font-medium tracking-widest uppercase block mb-2">Eje 5</span>
                    <h2 className="text-4xl md:text-5xl font-light text-heading mb-4">Sound & Vision: El Pulso Creativo</h2>
                    <p className="text-xl text-gray-500 font-light italic">
                        "La disciplina de crear: rigor técnico y alma."
                    </p>
                    <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Mi <span className="text-primary font-medium">Mentalidad Maker</span> nace de la curiosidad por entender cómo funcionan las cosas y el placer de construirlas.
                        Como en la producción musical, un proyecto organizacional requiere equilibrar la <span className="text-heading font-medium">estructura (teoría)</span> con la <span className="text-heading font-medium">interpretación (humanidad)</span>.
                    </p>
                </motion.div>


                {/* The Creative Soundboard */}
                <div className="relative max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                    {/* Top Bar (Player Visual) */}
                    <div className="bg-gray-900 text-white p-6 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/80 transition-colors"
                            >
                                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                            </button>
                            <div>
                                <div className="text-xs text-primary font-bold tracking-widest uppercase mb-1">NOW PLAYING</div>
                                <div className="text-lg font-light">
                                    {activeTrack ? tracks.find(t => t.id === activeTrack)?.title : "Selecciona un Track"}
                                </div>
                            </div>
                        </div>
                        {/* Waveform Visualization */}
                        <div className="flex items-end space-x-1 h-8 opacity-80">
                            {[...Array(20)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{
                                        height: isPlaying ? [10, 32, 15, 28, 10] : 4,
                                        opacity: isPlaying ? 1 : 0.3
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        repeat: Infinity,
                                        repeatType: "reverse",
                                        delay: i * 0.05
                                    }}
                                    className="w-1 bg-primary rounded-t-sm"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Tracks List */}
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-linear-to-b from-gray-50 to-white">
                        {tracks.map((track) => (
                            <motion.button
                                key={track.id}
                                onClick={() => { setActiveTrack(track.id); setIsPlaying(true); }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`p-6 rounded-xl border text-left transition-all duration-300 flex items-start space-x-4 group ${activeTrack === track.id
                                    ? "border-primary bg-primary/5 shadow-md"
                                    : "border-gray-200 bg-white hover:border-primary/30"
                                    }`}
                            >
                                <div className={`p-3 rounded-lg ${activeTrack === track.id ? "bg-primary text-white" : "bg-gray-100 text-gray-400 group-hover:text-primary"}`}>
                                    <track.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className={`text-lg font-medium mb-1 ${activeTrack === track.id ? "text-primary" : "text-heading"}`}>
                                        {track.title}
                                    </h4>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{track.role}</p>
                                    <p className="text-sm text-gray-500 leading-snug">
                                        {track.desc}
                                    </p>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
