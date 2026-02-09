"use client"
import { useEffect, useRef } from "react"

export default function useSectionSnap(sectionIds: string[]) {
    const isScrolling = useRef(false)
    const currentIndex = useRef(0)

    useEffect(() => {
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter(Boolean) as HTMLElement[]

        if (!sections.length) return

        const scrollToSection = (index: number) => {
            if (index < 0 || index >= sections.length) return

            isScrolling.current = true
            currentIndex.current = index

            sections[index].scrollIntoView({ behavior: "smooth" })

            setTimeout(() => {
                isScrolling.current = false
            }, 800) // durée du scroll
        }

        const handleWheel = (e: WheelEvent) => {
            if (isScrolling.current) return

            if (e.deltaY > 10) {
                // scroll vers le bas
                scrollToSection(currentIndex.current + 1)
            } else if (e.deltaY < -10) {
                // scroll vers le haut
                scrollToSection(currentIndex.current - 1)
            }
        }

        window.addEventListener("wheel", handleWheel, { passive: true })

        return () => window.removeEventListener("wheel", handleWheel)
    }, [sectionIds])
}
