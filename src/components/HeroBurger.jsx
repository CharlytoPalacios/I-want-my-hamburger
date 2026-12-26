import { useMemo, useState } from "react";
import { generateBurgerItems } from "../utils/burgerGenerator";
import "../styles/HeroBurger.css";

function BurgerSvg({ size }) {
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
            {/* Pan superior café cocido */}
            <path d="M10 28 C10 14, 54 14, 54 28 Z" fill="#8b4513" />
            {/* Queso / toque cálido */}
            <rect x="11" y="30" width="42" height="5" rx="2" fill="#ffb703" />
            {/* Carne cocida */}
            <rect x="9" y="36" width="46" height="9" rx="4" fill="#4e2410" />
            {/* Pan inferior */}
            <path
                d="M11 47 H53 V51 C53 54, 50 56, 47 56 H17 C14 56, 11 54, 11 51 Z"
                fill="#7a3b10"
            />
        </svg>
    );
}

export default function HeroBurger() {
    const burgers = useMemo(() => generateBurgerItems(18), []);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <section
            className={`hero-burger ${darkMode ? "dark-mode" : ""}`}
            aria-label="Portada principal"
        >
            <button
                type="button"
                className="theme-toggle-btn"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-pressed={darkMode}
            >
                {darkMode ? "☀️ Modo claro" : "🌙 Modo oscuro"}
            </button>

            <div className="hero-parallelogram" />

            <div className="hero-burgers-layer">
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

            <h1 className="hero-title">I want my burger</h1>
        </section>
    );
}