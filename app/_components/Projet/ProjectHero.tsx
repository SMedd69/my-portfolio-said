/* eslint-disable @next/next/no-img-element */
"use client"
import { motion } from "framer-motion"

export default function ProjectHero({
    title,
    video,
    img,
    tech
}: {
    title: string;
    video: string;
    img: string;
    tech: string[]
}) {
    return (
        <section className="relative border-b h-screen w-full flex items-center justify-center text-white overflow-hidden">

            {/* VIDEO BG */}
            {video ? (
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    src={video}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
            ) : (
                <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={img}
                    alt={`img_${title.toLocaleLowerCase()}`}
                />
            )}


            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

            {/* CONTENT */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center px-6"
            >
                <h1 className="text-5xl md:text-7xl font-bold mb-16">
                    <span className="pointer-events-none z-10 bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-7xl leading-none font-bold tracking-tighter whitespace-pre-wrap text-transparent">
                        {title}
                    </span>
                </h1>

                <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {tech.map((t) => (
                        <div key={t} className="px-2 shadow-md shadow-cyan-300 py-1 rounded-md bg-card border text-primary font-bold border-border">
                            {t}
                        </div>
                    ))}
                </div>

                {/* <div className="flex gap-4 justify-center">
                    <button className="px-6 py-3 bg-white text-black rounded-md font-semibold">
                        Voir la démo
                    </button>
                </div> */}
            </motion.div>
        </section>
    )
}
