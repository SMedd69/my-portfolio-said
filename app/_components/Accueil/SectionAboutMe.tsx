import { UserStar } from "lucide-react";

export default function SectionAboutMe() {
    return (
        <div className="w-full bg-card mx-auto px-6 py-24">
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <UserStar className="dark:text-amber-400 text-amber-600" size={38}/>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                        À propos de moi
                    </h2>
                </div>

                <p className="text-primary/70 leading-relaxed">
                    Je pratique le développement en autodidacte depuis fin 2021, avec une
                    approche simple : apprendre en construisant. Chaque projet a été une
                    occasion d&apos;explorer un nouveau domaine, de comprendre des systèmes
                    complexes et de repousser mes limites techniques.
                </p>

                <p className="text-primary/70 leading-relaxed">
                    Aujourd&apos;hui, je suis capable de transformer une idée en produit
                    concret, en passant par la conception, l&apos;architecture et le
                    développement complet. Mes réalisations couvrent des domaines variés :
                    jeux vidéo avec Unity et C#, moteur 3D en C++, intelligence
                    artificielle, applications web full-stack et outils desktop.
                </p>

                <p className="text-primary/70 leading-relaxed">
                    Ce qui me motive, c&apos;est de comprendre comment les choses fonctionnent
                    en profondeur et de créer des solutions techniques solides, utiles et
                    évolutives.
                </p>
            </div>
        </div>
    );
}
