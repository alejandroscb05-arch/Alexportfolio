"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section id="manifesto" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background">
            {/* Abstract Background Pulse */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="w-[60vw] h-[60vw] rounded-full bg-linear-to-tr from-primary/10 to-transparent blur-3xl opacity-30"
                />
                <motion.div
                    animate={{
                        rotate: 360,
                    }}
                    transition={{
                        duration: 100,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute w-[80vw] h-[80vw] border border-primary/5 rounded-full opacity-20"
                />
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-4"
                >
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase bg-surface border border-secondary text-gray-500">
                        Manifiesto de Resonancia
                    </span>

                    <h1 className="text-5xl md:text-7xl font-light tracking-tight text-heading text-foreground">
                        Arquitectura Humana <br />
                        <span className="font-normal text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-400">
                            & Estrategia
                        </span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-lg md:text-xl text-gray-600 font-light max-w-2xl mx-auto leading-relaxed"
                >
                    "Aplico trece años de experiencia en procesos de aprendizaje, uniendo la <span className="text-primary font-medium">sensibilidad del mentor</span> con la <span className="text-primary font-medium">precisión del estratega</span> para potenciar el desarrollo de las organizaciones."
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-32 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-linear-to-b from-gray-300 to-transparent relative overflow-hidden">
                    <motion.div
                        animate={{ top: ["0%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 left-0 w-full h-1/2 bg-primary"
                    />
                </div>
            </motion.div>
        </section>
    );
}
