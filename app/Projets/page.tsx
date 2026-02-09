"use client";

import Section from "@/components/Section";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { projects } from "@/data/projects";
import { Eye, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function ProjectsPage() {
    const allTechs = Array.from(
        new Set(projects.flatMap(p => p.tech))
    )

    const [search, setSearch] = useState("")
    const [activeFilter, setActiveFilter] = useState<string | null>(null)

    const filteredProjects = useMemo(() => {
        return projects.filter(project => {
            const matchesSearch =
                project.title.toLowerCase().includes(search.toLowerCase()) ||
                project.description.toLowerCase().includes(search.toLowerCase())

            const matchesFilter =
                !activeFilter || project.tech.includes(activeFilter)

            return matchesSearch && matchesFilter
        })
    }, [search, activeFilter])


    return (
        <Section id="Hero">
            <div className="relative min-h-screen w-full px-6 py-16 max-w-7xl mx-auto">
                <header className="ml-4">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
                        <div className="flex items-center gap-2">
                            <h1 className="text-5xl font-bold">Projets</h1>
                            <div className="py-2 px-4 rounded-full ring-1 dark:ring-emerald-400 ring-emerald-600 font-black text-xl bg-card border">
                                {filteredProjects.length}
                            </div>
                        </div>

                        <div className="relative w-full md:w-80 mr-9">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <Input
                                placeholder="Rechercher un projet..."
                                className="pl-10"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                    </div>
                    <div className="flex flex-wrap gap-2 mb-8">
                        <Button
                            variant={activeFilter === null ? "default" : "outline"}
                            onClick={() => setActiveFilter(null)}
                        >
                            Tous
                        </Button>

                        {allTechs.map(tech => (
                            <Button
                                key={tech}
                                variant={activeFilter === tech ? "default" : "outline"}
                                onClick={() => setActiveFilter(tech)}
                            >
                                {tech}
                            </Button>
                        ))}
                    </div>

                </header>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project, index) => (
                        <Card key={index} className="group relative overflow-hidden border-border/60 bg-background/60 backdrop-blur-xl transition hover:shadow-xl hover:-translate-y-1 flex flex-col">
                            {/* IMAGE */}
                            <div className="relative h-48 w-full border-b overflow-hidden">
                                <Image
                                    src={project.images[0]}
                                    alt={"img_" + project.title.toLocaleLowerCase()}
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-radial from-cyan/60 via-black/10 to-transparent" />
                            </div>

                            {/* CONTENT */}
                            <CardContent className="p-5 space-y-4 flex-1">
                                <div className="space-y-1">
                                    <CardTitle className="text-xl font-bold">{project.title}</CardTitle>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t, idx) => (
                                            <span
                                                key={idx}
                                                className="text-xs font-medium px-2 py-1 rounded-md bg-accent/20 text-accent-foreground border border-accent/30"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <CardDescription className="text-sm text-muted-foreground line-clamp-3">
                                    {project.description}
                                </CardDescription>
                            </CardContent>

                            {/* FOOTER */}
                            <CardFooter className="p-5 pt-0 mt-auto">
                                <div className="flex gap-2 w-full">
                                    <Link href={`/Projet/${project.slug}`} className="flex-1">
                                        <Button variant="outline" className="w-full">
                                            <Eye className="mr-2 h-4 w-4" /> Détails
                                        </Button>
                                    </Link>

                                    {/* <Button className="flex-1 w-full">
                                        <CogIcon className="mr-2 h-4 w-4" /> Tester
                                    </Button> */}
                                </div>
                            </CardFooter>

                            <BorderBeam size={120} />
                        </Card>

                    ))}
                </div>
            </div>
        </Section>
    )
}