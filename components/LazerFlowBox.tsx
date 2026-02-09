/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef } from "react";
import LaserFlow from "./LaserFlow";
import { useTheme } from "next-themes";

const LazerFlowBox = ({
    children
}: {
    children: React.ReactNode
}) => {
    const revealImgRef = useRef(null);
    const theme = useTheme().theme;

    return (
        <div
            style={{
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
            }}
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const el: any = revealImgRef.current;

                if (el) {
                    el.style.setProperty('--mx', `${x}px`);
                    el.style.setProperty('--my', `${y}px`);
                }
            }}

            onMouseLeave={() => {
                const el: any = revealImgRef.current;
                if (el) {
                    el.style.setProperty('--mx', '-9999px');
                    el.style.setProperty('--my', '-9999px');
                }
            }}
        >
            <LaserFlow
                horizontalBeamOffset={0.1}
                verticalBeamOffset={0.172}
                color="#CF9EFF"
                horizontalSizing={0.65}
                verticalSizing={2.2}
                wispDensity={5}
                wispSpeed={15}
                wispIntensity={5}
                flowSpeed={0.35}
                flowStrength={0.25}
                fogIntensity={0.45}
                fogScale={0.3}
                fogFallSpeed={0.6}
                decay={1.1}
                falloffStart={0.9}
            />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                zIndex: 6
            }}>
                {children}
            </div>

            <img
                ref={revealImgRef}
                src="/SaïdMeddahiPhoto.jfif"
                alt="Reveal effect"
                className={`absolute inset-0 w-full h-full object-cover object-center z-5 pointer-events-none transition-all duration-300 ${theme === 'dark'
                        ? 'mix-blend-lighten opacity-30'
                        : 'mix-blend-darken opacity-50'
                    }`}
                style={{
                    WebkitMaskImage:
                        'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
                    maskImage:
                        'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                }}
            />


        </div>
    );
}

export default LazerFlowBox;