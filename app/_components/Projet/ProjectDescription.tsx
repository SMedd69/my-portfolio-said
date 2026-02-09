import { Info } from "lucide-react";

export default function ProjectDescription({
    description
}: {
    description: string;
}) {
    return (
        <section className="py-24 px-6 max-w-5xl mx-auto border-b border-primary/50">
            <div className="mb-6 flex items-center gap-2">
                <Info className="dark:text-amber-400 text-amber-600" size={38}/>
                <h2 className="text-3xl font-bold">À propos du projet</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
                {description}
            </p>
        </section>
    )
}