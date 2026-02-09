import { projects } from "@/data/projects"
import type { Metadata } from "next"

interface Props {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;

    const project = projects.find(p => p.slug === slug)

    if (!project) {
        return {
            title: "Projet introuvable"
        }
    }

    return {
        title: "Projet | " + project.title,
        description: project.description
    }
}

export default function LayoutProject({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
