export default function ProjectCTA({ github, demo }: { github?: string; demo?: string }) {
    return (
        <section className="py-24 px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">Intéressé par ce projet ?</h2>
            <div className="flex justify-center gap-4">
                {github && (
                    <a href={github} target="_blank" className="px-6 py-3 bg-primary text-primary-foreground rounded-md">
                        Voir le code
                    </a>
                )}
                {demo && (
                    <a href={demo} target="_blank" className="px-6 py-3 border rounded-md">
                        Voir la démo
                    </a>
                )}
            </div>
        </section>
    )
}
