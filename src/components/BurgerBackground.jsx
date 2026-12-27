import { useMemo } from "react";
import { generateBurgerItems } from "../utils/burgerGenerator";
import "../styles/BurgerBackground.css";

function BurgerSvg({ size }) {
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
            <path d="M10 28 C10 14, 54 14, 54 28 Z" fill="#8b4513" />
            <rect x="11" y="30" width="42" height="5" rx="2" fill="#ffb703" />
            <rect x="9" y="36" width="46" height="9" rx="4" fill="#4e2410" />
            <path
                d="M11 47 H53 V51 C53 54, 50 56, 47 56 H17 C14 56, 11 54, 11 51 Z"
                fill="#7a3b10"
            />
        </svg>
    );
}

export default function BurgerBackground({ showParallelogram = true }) {
    const burgers = useMemo(() => generateBurgerItems(22), []);

    return (
        <>
            {/* Franja diagonal: solo visible en la portada principal */}
            {showParallelogram && (
                <div className="global-parallelogram" aria-hidden="true" />
            )}

            {/* Capa fija de hamburguesas: presente en todas las páginas */}
            <div className="global-burgers-layer" aria-hidden="true">
                {burgers.map((b) => (
                    <div
                        key={b.id}
                        className="burger-item"
                        style={{
                            left: b.left,
                            top: b.top,
                            opacity: b.opacity,
                            transform: `translate(-50%, -50%) rotate(${b.rotate}deg)`,
                        }}
                    >
                        <BurgerSvg size={b.size} />
                    </div>
                ))}
            </div>
        </>
    );
}