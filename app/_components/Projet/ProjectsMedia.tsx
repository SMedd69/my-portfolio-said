import { Lens } from "@/components/ui/lens";
import { Images } from "lucide-react";

/* eslint-disable @next/next/no-img-element */
export default function ProjectMedia({ images }: { images: string[] }) {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto">
            <div className="mb-10 flex items-center gap-2">
                <Images className="dark:text-emerald-400 text-emerald-600" size={38}/>
                <h2 className="text-3xl font-bold">Galerie</h2>
                <div className="border ml-2 py-1 px-3 rounded-full text-xl font-black bg-card ring-1 dark:ring-emerald-400 ring-emerald-600">
                    {images.length}
                </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
                {images.map((src, i) => (
                    <div key={i} className="dark:bg-emerald-200 bg-emerald-600 p-1 rounded-xl">
                        <Lens
                            zoomFactor={2}
                            lensSize={150}
                            isStatic={false}
                            ariaLabel="Zoom Area"
                        >
                            <img alt="img" height={500} width={500} src={src} className="rounded-xl shadow-lg" />
                        </Lens>
                    </div>
                ))}
            </div>
        </section>
    )
}
