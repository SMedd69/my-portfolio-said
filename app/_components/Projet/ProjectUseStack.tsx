import { BorderBeam } from "@/components/ui/border-beam";
import { CogIcon } from "lucide-react";

export default function ProjectUseStack({ tech }: { tech: string[] }) {
    return (
        <section className="py-14 px-6 bg-muted/40">
            <div className="max-w-5xl mx-auto">
                <div className="mb-10 flex items-center gap-2">
                    <CogIcon className="dark:text-purple-400 text-purple-600" size={38}/>
                    <h2 className="text-3xl font-bold">Technologies utilisées</h2>
                </div>
                <div className="flex flex-wrap gap-4">
                    {tech.map((t) => (
                        <div key={t} className="relative rounded-xl">
                            <div className="px-5 py-3 rounded-xl bg-background border border-border shadow-sm shadow-primary/30">
                                {t}
                            </div>
                            <BorderBeam size={80} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
