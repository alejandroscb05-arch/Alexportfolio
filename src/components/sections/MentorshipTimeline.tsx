"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Users, Palette, BookOpen, GraduationCap, Building, Activity, ShieldCheck, Cpu, Sprout } from "lucide-react";

const milestones = [
    {
        year: "2012",
        age: "15 años",
        title: "Iniciación Técnica",
        description: "Comienzo en la enseñanza de artes; gestión de los primeros grupos y dinámicas de confianza grupal.",
    },
    {
        year: "2014",
        age: "17 años",
        title: "Dirección Creativa y Diseño",
        description: "Co-dirección de centros artísticos y primeros pasos autodidactas en el mundo del diseño gráfico.",
    },
    {
        year: "2015 - 2018",
        age: "",
        title: "Formación Psicológica",
        description: "Desarrollo del rigor científico y la ética profesional necesaria para el acompañamiento institucional.",
    },
    {
        year: "2020",
        age: "22 años",
        title: "Desarrollo Institucional",
        subtitle: "Fundación San Felipe de Jesús",
        description: "Inmersión en la estructura interna. Integración de procesos de marketing, comunicación y sostenibilidad desde la base operativa.",
    },
    {
        year: "Actualidad",
        age: "28 años",
        title: "Arquitectura Humana",
        description: "Consultoría centrada en la ejecución de modelos de desarrollo, equilibrando la precisión del estratega con la sensibilidad del mentor.",
    },
];

export default function MentorshipTimeline() {
    const containerRef = useRef(null);

    const milestones = [
        {
            year: "2012",
            title: "Iniciación y Autoridad",
            icon: Users,
            short: "Comienzo en la enseñanza de artes; gestión de los primeros grupos y dinámicas de confianza grupal.",
            full: "Comencé compartiendo conocimientos técnicos en artes escénicas. Este rol temprano me desafió a gestionar la autoridad frente a audiencias diversas y, en ocasiones, escépticas. Aquí aprendí que la verdadera legitimidad no nace del cargo, sino de la capacidad de escuchar y resolver necesidades reales de un grupo."
        },
        {
            year: "2014",
            title: "Dirección Creativa y Diseño",
            icon: Palette,
            short: "Co-dirección de centros artísticos y primeros pasos autodidactas en el mundo del diseño gráfico.",
            full: "Asumí roles de co-dirección en espacios artísticos, coordinando proyectos donde la alineación de talentos era el objetivo principal. En esta etapa, mi curiosidad me llevó a mis primeros aprendizajes en diseño gráfico, descubriendo la tecnología como un lenguaje para dar forma a la identidad."
        },
        {
            year: "2015",
            title: "El Compromiso Ético",
            icon: BookOpen,
            short: "Desarrollo del rigor científico y la ética profesional necesaria para el acompañamiento institucional.",
            full: "Elegí la Psicología no como una búsqueda académica aislada, sino como un compromiso ético para profesionalizar la guía que ya brindaba de manera intuitiva. Mi objetivo era dotar a cada proceso de orientación de un marco científico riguroso y una ética humana inquebrantable."
        },
        {
            year: "2018",
            title: "Síntesis y Egreso",
            icon: GraduationCap,
            short: "Transición de la clínica del comportamiento a la salud de las organizaciones.",
            full: "Concluí mi formación académica con una visión clara: la psicología debe ser aplicada para fortalecer las estructuras donde las personas conviven. Inicié la transición hacia el impacto institucional, preparando el terreno para unir la clínica del comportamiento con la salud de las organizaciones."
        },
        {
            year: "2020",
            title: "El Laboratorio Institucional",
            icon: Building,
            short: "Inmersión en la estructura interna. Integración de procesos de marketing y sostenibilidad desde la base operativa.",
            full: "Mi ingreso a la Fundación San Felipe de Jesús marcó el inicio de mi trayectoria profesional formal. Fue el espacio donde mis habilidades previas en diseño y tecnología se fundieron con el Desarrollo Organizacional, permitiéndome descubrir que una institución solo es sostenible cuando su arquitectura operativa es profundamente humana."
        },
        {
            year: "Actualidad",
            title: "Arquitectura Humana",
            icon: Activity,
            short: "Consultoría centrada en la ejecución de modelos de desarrollo, equilibrando la precisión del estratega con la sensibilidad del mentor.",
            full: "Consolido más de una década de facilitación en una práctica de consultoría estratégica. Hoy acompaño a organizaciones y redes de aliados a transitar de la operatividad a la trascendencia, asegurando que cada sistema diseñado respete y potencie el pulso humano que lo habita."
        }
    ];

    const valueCards = [
        {
            title: "Gestión de la Confianza Temprana",
            icon: ShieldCheck,
            text: "Más de una década liderando grupos y gestionando dinámicas humanas. He desarrollado la capacidad de superar barreras generacionales y jerárquicas mediante la competencia técnica y la empatía estratégica."
        },
        {
            title: "Mentalidad Maker",
            icon: Cpu,
            text: "Integración natural del diseño, la tecnología y la psicología. Utilizo herramientas creativas cultivadas desde la adolescencia para resolver retos complejos de comunicación y estructura institucional."
        },
        {
            title: "Mentoría como Co-construcción",
            icon: Sprout,
            text: "Entiendo la consultoría como un acompañamiento profundo. No impongo estrategias; facilito procesos donde los equipos descubren y potencian sus propias capacidades para autoresolver sus desafíos."
        }
    ];

    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    return (
        <section id="mentorship" className="py-24 bg-surface relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-24"
                >
                    <span className="text-primary text-sm font-medium tracking-widest uppercase block mb-2">Eje 1</span>
                    <h2 className="text-4xl md:text-5xl font-light text-heading mb-4">The Mentorship Journey</h2>
                    <p className="text-xl text-gray-500 italic font-light">"De la Intuición a la Arquitectura"</p>
                    <p className="mt-8 text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Mi trayectoria en la facilitación no comenzó con un título, sino con la práctica directa de la enseñanza. Lo que inició como el deseo de compartir habilidades en la música y la danza, se transformó rápidamente en una comprensión profunda de la responsabilidad que conlleva liderar el crecimiento de otros.
                    </p>
                </motion.div>

                <div ref={containerRef} className="relative mb-32">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-linear-to-b from-transparent via-primary/30 to-transparent" />

                    <div className="space-y-12 md:space-y-24">
                        {milestones.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                <div className="flex-1 w-full md:w-1/2 px-4 md:px-12 text-center md:text-left">
                                    <div className={`glass p-8 rounded-2xl shadow-sm border border-white/50 hover:border-primary/30 transition-colors duration-300 ${index % 2 === 0 ? "md:text-left" : "md:text-right"
                                        }`}>
                                        <div className={`flex flex-col ${index % 2 === 0 ? "md:items-start" : "md:items-end"}`}>
                                            <div className={`flex items-center gap-3 mb-2 justify-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                                                <span className="text-2xl font-bold text-primary">{item.year}</span>
                                                <div className="p-1.5 bg-primary/10 rounded-full text-primary">
                                                    <item.icon className="w-4 h-4" />
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-medium text-heading mb-3">{item.title}</h3>

                                            <div className="relative overflow-hidden">
                                                <motion.p
                                                    initial={false}
                                                    animate={{ opacity: expandedIndex === index ? 0 : 1, height: expandedIndex === index ? 0 : "auto" }}
                                                    className="text-gray-600 font-light leading-relaxed text-sm mb-2"
                                                >
                                                    {item.short}
                                                </motion.p>

                                                <motion.p
                                                    initial={false}
                                                    animate={{ opacity: expandedIndex === index ? 1 : 0, height: expandedIndex === index ? "auto" : 0 }}
                                                    className="text-gray-600 font-light leading-relaxed text-sm"
                                                >
                                                    {item.full}
                                                </motion.p>
                                            </div>

                                            <button
                                                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                                                className="text-xs text-primary font-medium uppercase tracking-wider mt-2 hover:underline focus:outline-hidden"
                                            >
                                                {expandedIndex === index ? "Leer menos" : "Leer historia completa"}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Timeline Node */}
                                <div className="relative z-10 flex-shrink-0 w-12 h-12 my-6 md:my-0 flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full bg-primary relative">
                                        <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
                                    </div>
                                    <div className="absolute w-12 h-12 rounded-full border border-primary/20 bg-background/50 backdrop-blur-xs" />
                                </div>

                                <div className="flex-1 w-full md:w-1/2 px-4 md:px-12 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Value Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {valueCards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + (index * 0.1) }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                        >
                            <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <card.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-medium text-heading mb-4 group-hover:text-primary transition-colors">{card.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {card.text}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Closing Block */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto bg-surface p-12 rounded-3xl border border-white shadow-inner"
                >
                    <h3 className="text-2xl font-light text-heading mb-6">Arquitectura Humana</h3>
                    <p className="text-xl text-gray-600 font-light leading-relaxed">
                        "Hoy, aplico este recorrido de aprendizaje en la consultoría, uniendo la <span className="font-medium text-primary">sensibilidad del mentor</span> con la <span className="font-medium text-primary">precisión del estratega</span>. Mi enfoque transforma la estructura técnica en un espacio de crecimiento donde la precisión estratégica nunca opaque la sensibilidad del proceso humano."
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
