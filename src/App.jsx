import { useState, useEffect } from "react";
import BurgerBackground from "./components/BurgerBackground";
import BurgerMenu from "./components/BurgerMenu";
import HeroBurger from "./components/HeroBurger";
import SloganLaserSection from "./components/SloganLaserSection";
import CatalogoPage from "./components/CatalogoPage";
import AcercaPage from "./components/AcercaPage.jsx";
import ScrollThermometer from "./components/ScrollThermometer";
import LavaFooter from "./components/LavaFooter";
import UbicacionesPage from "./components/UbicacionesPage";
import PromoPage from "./components/PromoPage";
import "./App.css";

const VALID_PAGES = ["inicio", "catalogo", "acerca", "ubicaciones", "promo"];

function getPageFromHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    return VALID_PAGES.includes(hash) ? hash : "inicio";
}

export default function App() {
    const [darkMode, setDarkMode] = useState(true);
    const [currentPage, setCurrentPage] = useState(getPageFromHash);

    useEffect(() => {
        const handleHashChange = () => {
            setCurrentPage(getPageFromHash());
            window.scrollTo({ top: 0, behavior: "smooth" });
        };

        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    const navigateTo = (page) => {
        const targetHash = `#${page}`;
        if (window.location.hash !== targetHash) {
            window.location.hash = targetHash;
        } else {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <div className={`app-shell ${darkMode ? "dark-mode" : "light-mode"}`}>
            {/* La franja diagonal solo aparece en el inicio */}
            <BurgerBackground showParallelogram={currentPage === "inicio"} />
            <BurgerMenu onNavigate={navigateTo} />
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
                {currentPage === "inicio" && (
                    <>
                        <HeroBurger />
                        <SloganLaserSection
                            onOpenCatalog={() => navigateTo("catalogo")}
                        />
                    </>
                )}

                {currentPage === "catalogo" && (
                    <CatalogoPage
                        onGoHome={() => navigateTo("inicio")}
                        onOpenPromo={() => navigateTo("promo")}
                    />
                )}

                {currentPage === "acerca" && (
                    <AcercaPage
                        onGoHome={() => navigateTo("inicio")}
                        onOpenCatalog={() => navigateTo("catalogo")}
                    />
                )}

                {currentPage === "ubicaciones" && (
                    <UbicacionesPage
                        onGoHome={() => navigateTo("inicio")}
                        onOpenCatalog={() => navigateTo("catalogo")}
                    />
                )}

                {currentPage === "promo" && (
                    <PromoPage
                        onGoHome={() => navigateTo("inicio")}
                        onOpenCatalog={() => navigateTo("catalogo")}
                    />
                )}

                <LavaFooter />
            </main>
        </div>
    );
}