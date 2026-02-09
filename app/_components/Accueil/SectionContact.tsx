import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import LazerFlowBox from "@/components/LazerFlowBox";

export default function SectionContact() {
    return (
        <div className="h-screen w-full">
            <LazerFlowBox>
                <div className="w-full max-w-3xl backdrop-blur-xl bg-primary/5 border border-primary/10 rounded-3xl p-8 md:p-12 shadow-2xl">

                    <div className="flex flex-col md:flex-row items-center gap-8">

                        {/* PHOTO */}
                        <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border border-primary/20 shadow-lg">
                            <Image
                                src="/SaïdMeddahiPhoto.jfif"
                                alt="Saïd Meddahi"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* INFOS */}
                        <div className="flex-1 text-center md:text-left space-y-5">

                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tight">Saïd Meddahi</h2>
                                <p className="text-muted-foreground">
                                    Tech Product Builder (Autodidacte) — IA, 3D & Applications
                                </p>
                            </div>

                            <div className="space-y-3 pt-2">
                                <a
                                    href="tel:0652661413"
                                    className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition border border-primary/10"
                                >
                                    <Phone className="w-5 h-5 text-purple-300" />
                                    <span>06 52 66 14 13</span>
                                </a>

                                <a
                                    href="mailto:s.meddahi.fo@gmail.com"
                                    className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition border border-primary/10"
                                >
                                    <Mail className="w-5 h-5 text-purple-300" />
                                    <span>s.meddahi.fo@gmail.com</span>
                                </a>
                            </div>

                        </div>
                    </div>
                </div>
            </LazerFlowBox>
        </div>
    );
}
