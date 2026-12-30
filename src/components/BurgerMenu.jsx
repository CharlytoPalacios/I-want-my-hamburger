import { useState, useEffect } from "react";
import "../styles/BurgerMenu.css";

const MENU_OPTIONS = [
    { id: "inicio", label: "Inicio" },
    { id: "catalogo", label: "Catálogo completo" },
    { id: "exitosos", label: "Pedidos más exitosos" },
    { id: "ubicaciones", label: "Ubicaciones frecuentes" },
    { id: "agendar", label: "Agendar pedido" },
    { id: "promo", label: "Promo" },
    { id: "acerca", label: "Acerca de nosotros" },
];

function StampBurgerSvg() {
    return (
        <svg viewBox="0 0 64 64" className="stamp-burger-svg" aria-hidden="true">
            {/* Pan superior */}
            <path d="M12 28 C12 15, 52 15, 52 28 Z" fill="#ff9429" />
            {/* Semillas */}
            <circle cx="24" cy="21" r="1.4" fill="#ffe600" />
            <circle cx="32" cy="19" r="1.4" fill="#ffe600" />
            <circle cx="40" cy="21" r="1.4" fill="#ffe600" />
            {/* Queso derretido */}
            <path d="M11 30 H53 L47 36 L41 32 L32 37 L23 32 L17 36 Z" fill="#ffe600" />
            {/* Carne a la plancha */}
            <rect x="10" y="36" width="44" height="9" rx="4.5" fill="#ff3c00" />
            {/* Pan inferior */}
            <path
                d="M12 47 H52 V51 C52 54, 49 56, 46 56 H18 C15 56, 12 54, 12 51 Z"
                fill="#ff7b00"
            />
        </svg>
    );
}

export default function BurgerMenu({ onNavigate }) {
    const [isOpen, setIsOpen] = useState(false);

    // Cerrar con la tecla Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const handleOptionClick = (e, id) => {
        if (
            id === "inicio" ||
            id === "catalogo" ||
            id === "acerca" ||
            id === "ubicaciones" ||
            id === "promo"
        ) {
            e.preventDefault();
            onNavigate?.(id);
        }
        setIsOpen(false);
    };

    return (
        <>
            {/* Botón fijo arriba a la izquierda con giro tipo plancha al abrir */}
            <button
                type="button"
                className={`burger-menu-trigger ${isOpen ? "is-open" : ""}`}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-controls="main-burger-drawer"
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            >
                <span className="trigger-line" />
                <span className="trigger-line" />
                <span className="trigger-line" />
            </button>

            {/* Fondo semitransparente para cerrar al hacer clic fuera */}
            <div
                className={`burger-backdrop ${isOpen ? "is-open" : ""}`}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
            />

            {/* Barrera negra con borde leve neón naranja */}
            <aside
                id="main-burger-drawer"
                className={`burger-drawer ${isOpen ? "is-open" : ""}`}
                aria-label="Menú principal"
                aria-hidden={!isOpen}
            >
                <div className="drawer-header">
                    <span className="drawer-brand">Menú</span>
                </div>

                <nav className="drawer-nav">
                    <ul className="drawer-list">
                        {MENU_OPTIONS.map((item) => (
                            <li key={item.id} className="drawer-item">
                                <a
                                    href={`#${item.id}`}
                                    className="drawer-link"
                                    onClick={(e) => handleOptionClick(e, item.id)}
                                >
                                    <span className="drawer-link-text">{item.label}</span>
                                    {/* Rayado inferior tipo fuego */}
                                    <span className="fire-scratch" aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Estampa circular con hamburguesa al final del menú */}
                <div className="drawer-stamp-wrapper" aria-hidden="true">
                    <div className="burger-stamp">
                        <div className="burger-stamp-inner">
                            <span className="stamp-top-text">I WANT MY</span>
                            <StampBurgerSvg />
                            <span className="stamp-bottom-text">BURGER</span>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}