"use client";

import { useState, useRef, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";

export default function NexusSlider() {
    const [sliderValue, setSliderValue] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div className="w-full">
            <div className="relative w-full max-w-5xl mx-auto h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/50 group select-none" ref={containerRef}>

                {/* Image Layers */}
                <div className="absolute inset-0 flex">

                    {/* BEFORE (Left - Complex/Traditional) */}
                    <div
                        className="absolute inset-y-0 left-0 bg-gray-100 flex items-center justify-center overflow-hidden"
                        style={{ width: `${sliderValue}%` }}
                    >
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                        <div className="text-center p-8 opacity-60">
                            <div className="font-serif text-4xl mb-4 text-gray-800 font-bold tracking-tight">Fundación Tradicional</div>
                            <div className="grid grid-cols-2 gap-4 text-xs font-serif text-gray-600 max-w-md mx-auto">
                                <div className="border border-gray-400 p-2">REPORTE ANUAL 2023</div>
                                <div className="border border-gray-400 p-2">MISIÓN Y VISIÓN</div>
                                <div className="border border-gray-400 p-2">ORGANIGRAMA</div>
                                <div className="border border-gray-400 p-2">DONANTES</div>
                            </div>
                            <p className="mt-8 font-mono text-xs text-red-500 bg-red-50 inline-block px-2 py-1">ERROR: NO_SIGNAL_FOUND</p>
                        </div>

                        <span className={`absolute bottom-6 left-6 bg-white/80 backdrop-blur-md text-gray-600 px-4 py-2 text-xs font-bold rounded-full shadow-sm transition-opacity duration-300 ${sliderValue < 15 ? 'opacity-0' : 'opacity-100'}`}>
                            Perspectiva Tradicional / Saturada
                        </span>
                    </div>

                    {/* AFTER (Right - Nexus/Clean) */}
                    <div
                        className="absolute inset-y-0 right-0 bg-white flex items-center justify-center overflow-hidden"
                        style={{ width: `${100 - sliderValue}%` }}
                    >
                        <div className="absolute inset-0 bg-linear-to-tr from-primary/5 to-transparent"></div>

                        <div className="text-center relative z-10">
                            <div className="w-32 h-32 mx-auto bg-primary rounded-full blur-[60px] opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

                            <div className="relative">
                                <span className="text-6xl md:text-7xl font-light text-heading tracking-tighter block mb-2">NEXUS</span>
                                <div className="h-px w-24 bg-primary mx-auto mb-4"></div>
                                <p className="text-primary tracking-[0.4em] text-xs uppercase font-medium">Sintonía Estratégica</p>
                            </div>

                            <div className="mt-12 flex gap-8 justify-center">
                                <div className="text-center">
                                    <span className="block text-2xl font-light text-heading">98%</span>
                                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">Claridad</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-2xl font-light text-heading">+3x</span>
                                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">Impacto</span>
                                </div>
                            </div>
                        </div>

                        <span className={`absolute bottom-6 right-6 bg-primary/90 text-white px-4 py-2 text-xs font-bold rounded-full shadow-lg transition-opacity duration-300 ${sliderValue > 85 ? 'opacity-0' : 'opacity-100'}`}>
                            Arquitectura de Marca / Resonancia
                        </span>
                    </div>
                </div>

                {/* Slider Handle */}
                <div
                    className="absolute inset-y-0 w-1 bg-white cursor-ew-resize flex items-center justify-center z-20 group-hover:bg-primary transition-colors touch-none"
                    style={{ left: `${sliderValue}%` }}
                >
                    <div className="w-10 h-10 bg-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.15)] flex items-center justify-center border-2 border-primary transform -translate-x-1/2 transition-transform hover:scale-110">
                        <MoveHorizontal className="w-5 h-5 text-primary" />
                    </div>
                </div>

                {/* Slider Input Logic */}
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-30"
                    aria-label="Comparación de identidad visual"
                />

                {/* Hotspots (Tooltips that appear at specific ranges) */}
                <div className={`absolute top-1/2 left-1/4 -translate-y-1/2 transform transition-all duration-500 ${sliderValue > 20 && sliderValue < 45 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} pointer-events-none`}>
                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 max-w-xs text-center">
                        <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Sustracción Estratégica</span>
                        <p className="text-sm text-gray-600 leading-tight">Eliminamos el ruido visual para que el mensaje central de la causa sea el protagonista.</p>
                    </div>
                </div>

                <div className={`absolute top-1/2 right-1/4 -translate-y-1/2 transform transition-all duration-500 ${sliderValue > 55 && sliderValue < 80 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} pointer-events-none`}>
                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 max-w-xs text-center">
                        <span className="text-xs font-bold text-primary uppercase block mb-1">Color de Resonancia</span>
                        <p className="text-sm text-gray-600 leading-tight">El uso del turquesa proyecta una identidad 'Tech-Humanist': eficiencia tecnológica con pulso humano.</p>
                    </div>
                </div>

            </div>

            <p className="text-center text-xs text-gray-400 mt-6 tracking-widest uppercase">Desliza para revelar la transformación</p>
        </div>
    );
}
