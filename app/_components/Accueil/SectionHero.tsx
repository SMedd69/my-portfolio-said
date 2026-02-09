import { BorderBeam } from "@/components/ui/border-beam";
import { IconCloud } from "@/components/ui/icon-cloud";
import { RetroGrid } from "@/components/ui/retro-grid";
import { imagesSlug } from "@/utils/Slugs";

const SectionHero = () => {
    return (
        <>
            <div className="bg-background relative flex min-h-screen w-full h-screen flex-col gap-6 items-center justify-around overflow-hidden border-b">
                <div className="relative rounded-full">
                    <IconCloud images={imagesSlug}/>
                    <BorderBeam duration={8} size={500} borderWidth={3}/>
                </div>

                <div className="flex flex-col items-start">
                <span className="text-xl font-medium">
                    Portfolio de
                </span>
                <span className="pointer-events-none z-10 bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-7xl leading-none font-bold tracking-tighter whitespace-pre-wrap text-transparent">
                    Saïd Meddahi
                </span>
                </div>

                <RetroGrid cellSize={90} lightLineColor="#000000" />
            </div>
        </>
    )
}

export default SectionHero;