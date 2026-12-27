import { useState } from "react";
import BurgerBackground from "./components/BurgerBackground";
import BurgerMenu from "./components/BurgerMenu"; // <-- Añadido
import HeroBurger from "./components/HeroBurger";
import SloganLaserSection from "./components/SloganLaserSection";
import ScrollThermometer from "./components/ScrollThermometer";
import LavaFooter from "./components/LavaFooter";
import "./App.css";

export default function App() {
    const [darkMode, setDarkMode] = useState(true);

    return (
        <div className={`app-shell ${darkMode ? "dark-mode" : "light-mode"}`}>
            <BurgerBackground />
            <BurgerMenu /> {/* <-- Menú fijo arriba a la izquierda */}
            <ScrollThermometer />

            <button
                type="button"
                className="theme-toggle-btn"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-pressed={darkMode}
            >
                {darkMode ? "☀️ Modo claro" : "🌙 Modo oscuro"}
            </button>

            <main className="app-main">
                <HeroBurger />
                <SloganLaserSection />
                <LavaFooter />
            </main>
        </div>
    );

    const [showTrigger, setShowTrigger] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            // Se muestra en el inicio y se oculta al bajar (salvo que el menú ya esté abierto)
            setShowTrigger(window.scrollY < window.innerHeight * 0.65 || isOpen);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isOpen]);
}