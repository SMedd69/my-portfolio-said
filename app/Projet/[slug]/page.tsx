import { projects } from "@/data/projects"
import { notFound } from "next/navigation"

import ProjectChallengeAndLearn from "@/app/_components/Projet/ProjectChallengeAndLearn"
import ProjectDescription from "@/app/_components/Projet/ProjectDescription"
import ProjectHero from "@/app/_components/Projet/ProjectHero"
import ProjectMedia from "@/app/_components/Projet/ProjectsMedia"
import ProjectUseStack from "@/app/_components/Projet/ProjectUseStack"

interface Props {
    params: Promise<{ slug: string }>
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;

    const project = projects.find((p) => p.slug === slug)

    if (!project) return notFound()

    return (
        <main>
            <ProjectHero title={project.title} video={project.video} img={project.images[0]} tech={project.tech} />
            <ProjectDescription description={project.description} />
            <ProjectMedia images={project.images} />
            <ProjectUseStack tech={project.tech} />
            <ProjectChallengeAndLearn challenges={project.challenges} />
            {/* <ProjectCTA github={project.github} demo={project.demo} /> */}
        </main>
    )
}
