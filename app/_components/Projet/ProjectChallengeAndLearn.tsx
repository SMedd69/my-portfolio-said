import { BookIcon } from "lucide-react";

export default function ProjectChallengeAndLearn({ challenges }: { challenges: string[] }) {
    return (
        <section className="py-24 px-6 max-w-5xl mx-auto">
            <div className="mb-6 flex items-center gap-2">
                <BookIcon size={38} className="dark:text-teal-400 text-teal-600"/>
                <h2 className="text-3xl font-bold">Défis & apprentissages</h2>
            </div>
            <ul className="space-y-4 text-muted-foreground list-disc pl-6">
                {challenges.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
        </section>
    )
}
