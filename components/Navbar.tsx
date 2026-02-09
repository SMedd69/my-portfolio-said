"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { BorderBeam } from "@/components/ui/border-beam";
import ToggleMode from "@/components/ToggleMode";

export default function Navbar() {
    const [visible, setVisible] = useState(true);
    const [hovered, setHovered] = useState(false);
    const lastScrollY = useRef(0);
    const hideTimeout = useRef<NodeJS.Timeout | null>(null);

    // Fonction pour gérer le scroll
    const handleScroll = () => {
        const currentScrollY = window.scrollY;

        // Afficher la navbar si scroll vers le haut
        if (currentScrollY < lastScrollY.current) {
            setVisible(true);
        } else if (currentScrollY > lastScrollY.current + 10) {
            // Masquer la navbar si scroll vers le bas
            setVisible(false);
        }

        lastScrollY.current = currentScrollY;

        // Reset du timer pour auto-hide après 3s sans scroll
        if (hideTimeout.current) clearTimeout(hideTimeout.current);
        hideTimeout.current = setTimeout(() => {
            if (!hovered) setVisible(false);
        }, 3000); // 3s
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (hideTimeout.current) clearTimeout(hideTimeout.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [hovered]);

    return (
        <nav
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`fixed top-0 left-0 w-full z-50 hover:border-b-2 hover:border-primary/20 bg-card backdrop-blur-md border-b transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"
                }`}
        >
            <div className="h-16 flex items-center justify-between px-6">
                <Link
                    href="/"
                    className="relative font-bold p-2 rounded-xl bg-background"
                >
                    Accueil
                    <BorderBeam size={30} />
                </Link>
                <div className="flex items-center gap-4">
                    <Link
                        href="/Projets"
                        className="relative font-bold p-2 rounded-xl bg-secondary"
                    >
                        Mes Projets
                        <BorderBeam size={30} />
                    </Link>
                    <Link
                        href="/#contact"
                        className="relative font-bold p-2 rounded-xl bg-primary/20 text-primary"
                    >
                        Contact
                        <BorderBeam size={30} />
                    </Link>
                    <ToggleMode />
                </div>
            </div>
        </nav>
    );
}
