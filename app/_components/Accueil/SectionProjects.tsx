import InfiniteMenu from "@/components/InfiniteMenu";
import { Meteors } from "@/components/ui/meteors"
import { RainbowButton } from "@/components/ui/rainbow-button";
import { projects } from "@/data/projects";
import Link from "next/link";

// const items = [
//     {
//         image: '/Projets/AlphaDeltaRP.jpg',
//         link: 'http://localhost:3000/Projets',
//         title: 'Self AI',
//         slug: 'selfai',
//         description: 'Création de modèle IA (LLM) 100% personnalisé'
//     },
//     {
//         image: '/Projets/CaptureJeu.PNG',
//         link: 'https://google.com/',
//         title: 'School',
//         description: 'Apprendre la programmation informatique'
//     },
//     {
//         image: '/Projets/ScreenShotUnity3DWater.png',
//         link: 'https://google.com/',
//         title: 'Agentic',
//         description: 'Logiciel de création d\'agent IA LLM'
//     },
//     {
//         image: '/Projets/KickCaptureEcran1.png',
//         link: 'https://google.com/',
//         title: 'Engine',
//         description: 'Moteur 3D, création de projet'
//     },
//     {
//         image: 'https://picsum.photos/600/600?grayscale',
//         link: 'https://google.com/',
//         title: 'Game',
//         description: 'Jeu Guerre style Spartiate'
//     },
//     {
//         image: 'https://picsum.photos/600/600?grayscale',
//         link: 'https://google.com/',
//         title: 'Simulation',
//         description: 'Jeu de simulation déplacement et combat main nue'
//     },
//     {
//         image: 'https://picsum.photos/600/600?grayscale',
//         link: 'https://google.com/',
//         title: 'Market',
//         description: 'MarketPlace Application mobile et web'
//     },
// ];

const SectionProjects = () => {
    return (
        <div className="relative w-full h-full bg-slate-200 dark:bg-slate-900 overflow-hidden">

            {/* Background meteors */}
            <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden border-b">
                <Meteors number={60} />
                <span className="pointer-events-none pb-12 bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-8xl leading-none font-black whitespace-pre-wrap text-transparent dark:from-white dark:to-slate-900/10">
                    Projets
                </span>
                <div
                    style={{
                        height: '580px',
                        position: 'relative',
                    }}
                    className="w-full bg-background bg-radial from-5% from-accent"
                >
                    <InfiniteMenu
                        items={projects}
                        scale={4}
                    />
                </div>
                <div className="mt-6">
                    <Link href={"/Projets"}>
                        <RainbowButton className="text-xl font-black py-6">
                            Voir tout les projets
                        </RainbowButton>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default SectionProjects
