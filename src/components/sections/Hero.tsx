"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="manifesto" className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background pt-32 pb-48 md:pt-40 md:pb-64">
            {/* Ambient Background */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.05, 0.1, 0.05],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="w-[80vw] h-[80vw] rounded-full bg-linear-to-tr from-primary/20 to-transparent blur-[120px]"
                />
            </div>

            <div className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center space-y-16 mb-12">

                {/* Header Section: Identity */}
                <div className="flex flex-col items-center space-y-8">
                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative w-40 h-40 md:w-48 md:h-48 rounded-full p-1.5 bg-linear-to-tr from-primary/20 via-white to-primary/10 shadow-2xl"
                    >
                        <div className="relative w-full h-full rounded-full overflow-hidden">
                            <Image
                                src="/profile.png"
                                alt="Alejandro Chávez"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase">
                            ¿Quién soy?
                        </span>
                        <div className="space-y-0 text-foreground">
                            <h2 className="text-5xl md:text-7xl font-normal tracking-tight">
                                Alejandro Chávez
                            </h2>
                            <h1 className="text-3xl md:text-5xl font-light tracking-tight opacity-80 leading-snug">
                                Arquitectura Humana <br className="md:hidden" />
                                <span className="font-normal italic text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-500">
                                    & Estrategia
                                </span>
                            </h1>
                        </div>
                    </motion.div>
                </div>

                {/* Body Section: Consolidated Bio Content */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-3xl space-y-10"
                >
                    <div className="space-y-8">
                        <p className="text-2xl md:text-3xl text-gray-800 font-light leading-snug">
                            Psicólogo con <span className="text-primary font-semibold">13 años de experiencia</span> y una trayectoria en consultoría estratégica y desarrollo organizacional.
                        </p>

                        <div className="h-[1px] w-24 bg-linear-to-r from-transparent via-primary/30 to-transparent mx-auto" />

                        <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                            Mi enfoque une la profundidad del diagnóstico institucional con la implementación de soluciones que transforman organizaciones en ecosistemas vivos. Traduzco necesidades complejas integrando el rigor de la <span className="text-foreground font-medium">metodología GpRD</span> con la agilidad del <span className="text-foreground font-medium">Design Thinking</span>. Nutro mi perspectiva de años en la música y la danza, aportando sensibilidad rítmica y presencia escénica a la facilitación de equipos de alto impacto.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
            >
                <div className="flex flex-col items-center space-y-4">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-gray-300">Explorar</span>
                    <div className="w-[1px] h-12 bg-linear-to-b from-primary/40 to-transparent relative overflow-hidden">
                        <motion.div
                            animate={{ top: ["0%", "100%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-0 left-0 w-full h-1/2 bg-primary/60"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
