import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import { BorderBeam } from "./ui/border-beam";

export default function ToggleMode() {
    return (
        <div className="relative bg-background flex items-center justify-center p-2 rounded-xl shadow-lg shadow-primary/15">
            <BorderBeam size={50} borderWidth={1}/>
            <AnimatedThemeToggler duration={900} />
        </div>
    )
}