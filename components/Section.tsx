"use client"
import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

export default function Section({
    children,
    id,
}: {
    children: React.ReactNode
    id: string
}) {
    const ref = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    history.replaceState(null, "", `#${id}`)
                }
            },
            {
                threshold: 0.6,
            },
        );

        observer.observe(el)

        return () => observer.disconnect()
    }, [id]);

    return (
        <motion.section
            ref={ref}
            id={id}
            className="min-h-screen flex items-center justify-center"
            initial={{ opacity: 0, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "backInOut" }}
            viewport={{ once: true, amount: 0.3 }}
        >
            {children}
        </motion.section>
    )
}
