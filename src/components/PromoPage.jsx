import "../styles/CatalogoPage.css";

/* =========================================================
   BASE LISTA PARA MAÑANA (SOLO RELLENA O AGREGA MÁS PROMOS)
   ========================================================= */
const PROMO_LIST = [
    {
        id: "promo-1",
        badge: "Promo 01",
        name: "Promo #1 (Por definir)",
        slogan: "Aquí va el eslogan corto que haga agua la boca.",
        description:
            "Espacio listo para detallar qué trae tu primera promoción, si incluye bebida o papas y para cuántas personas rinde.",
        tags: ["Combo", "Bolso térmico"],
        featured: true,
    },
    {
        id: "promo-2",
        badge: "Promo 02",
        name: "Promo #2 (Por definir)",
        slogan: "Tu segunda promo estrella lista para la plancha.",
        description:
            "Espacio listo para describir la segunda promoción (ideal para días sin clases, grupos de estudio o vecinos de Yanaka).",
        tags: ["Días libres", "Cupos limitados"],
        featured: false,
    },
    {
        id: "promo-3",
        badge: "Promo 03",
        name: "Promo #3 (Por definir)",
        slogan: "La promo que nadie deja pasar.",
        description:
            "Espacio listo para tu tercera promoción. Mañana puedes editar estas tres y duplicar el bloque si sumamos más.",
        tags: ["Edición especial", "Para compartir"],
        featured: false,
    },
];

const RANDOM_SKEWERS = [
    { id: "psk-1", top: "10%", left: "3%", rotate: -24, size: 52 },
    { id: "psk-2", top: "36%", right: "4%", rotate: 30, size: 56 },
    { id: "psk-3", top: "70%", left: "4%", rotate: 18, size: 48 },
];

const DISTINCT_FLAMING_BURGERS = [
    { id: "pfb-1", top: "16%", right: "7%", rotate: 10, size: 60 },
    { id: "pfb-2", top: "62%", right: "6%", rotate: -10, size: 56 },
];

function SkewerSvg({ size = 52 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
            <line x1="10" y1="54" x2="56" y2="8" stroke="#d9a066" strokeWidth="3" strokeLinecap="round" />
            <rect x="17" y="37" width="13" height="9" rx="4" transform="rotate(-45 23.5 41.5)" fill="#7a2e14" stroke="#ff7b00" strokeWidth="1.2" />
            <rect x="27" y="27" width="13" height="9" rx="4" transform="rotate(-45 33.5 31.5)" fill="#9e3c16" stroke="#ff9429" strokeWidth="1.2" />
            <rect x="37" y="17" width="13" height="9" rx="4" transform="rotate(-45 43.5 21.5)" fill="#7a2e14" stroke="#ff7b00" strokeWidth="1.2" />
            <circle cx="29" cy="36" r="2.3" fill="#ffe600" />
            <circle cx="39" cy="26" r="2.3" fill="#ff3c00" />
        </svg>
    );
}

function FlamingBurgerSvg({ size = 56, className = "" }) {
    return (
        <svg width={size} height={size} viewBox="0 0 72 72" className={`flaming-burger-svg ${className}`} aria-hidden="true">
            <path d="M36 4 C40 12, 48 13, 46 23 C49 19, 54 20, 52 28 C44 26, 28 26, 20 28 C18 20, 23 19, 26 23 C24 13, 32 12, 36 4 Z" fill="#ff3c00" />
            <path d="M36 10 C39 16, 43 18, 42 25 C38 24, 34 24, 30 25 C29 18, 33 16, 36 10 Z" fill="#ffe600" />
            <path d="M14 39 C14 27, 58 27, 58 39 Z" fill="#ff9429" />
            <circle cx="26" cy="33" r="1.4" fill="#ffe600" />
            <circle cx="36" cy="31" r="1.4" fill="#ffe600" />
            <circle cx="46" cy="33" r="1.4" fill="#ffe600" />
            <path d="M13 41 H59 L52 47 L45 43 L36 48 L27 43 L20 47 Z" fill="#ffe600" />
            <rect x="12" y="47" width="48" height="9" rx="4.5" fill="#7a240e" stroke="#ff5500" strokeWidth="1.2" />
            <path d="M15 58 H57 V61 C57 64, 54 66, 51 66 H21 C18 66, 15 64, 15 61 Z" fill="#d96b14" />
        </svg>
    );
}

export default function PromoPage({ onGoHome, onOpenCatalog, onSelectPromo }) {
    return (
        <section className="catalogo-page" aria-label="Promociones">
            {/* Misma capa ambiental que el catálogo */}
            <div className="catalogo-ambient-layer" aria-hidden="true">
                {RANDOM_SKEWERS.map((sk) => (
                    <div
                        key={sk.id}
                        className="cat-floating-skewer"
                        style={{
                            top: sk.top,
                            left: sk.left,
                            right: sk.right,
                            transform: `rotate(${sk.rotate}deg)`,
                        }}
                    >
                        <SkewerSvg size={sk.size} />
                    </div>
                ))}

                {DISTINCT_FLAMING_BURGERS.map((fb) => (
                    <div
                        key={fb.id}
                        className="cat-floating-flaming-burger"
                        style={{
                            top: fb.top,
                            left: fb.left,
                            right: fb.right,
                            transform: `rotate(${fb.rotate}deg)`,
                        }}
                    >
                        <FlamingBurgerSvg size={fb.size} />
                    </div>
                ))}
            </div>

            {/* Encabezado listo */}
            <header className="catalogo-header">
                <button type="button" className="catalogo-back-btn" onClick={onGoHome}>
                    ← Volver al inicio
                </button>

                <div className="catalogo-hero-emblem">
                    <FlamingBurgerSvg size={68} className="header-flaming-icon" />
                    <h1 className="catalogo-title">Promos para hamburgueseros</h1>
                </div>

                <p className="catalogo-subtitle">
                    Combos pensados para salvar el hambre real, días sin clases y juntas con amigos.
                </p>
                <span className="catalogo-fire-line" aria-hidden="true" />
            </header>

            {/* Bloques por promo reutilizando los mismos marcos neón con fuego */}
            <div className="catalogo-sections-wrap">
                <section className="cat-block" aria-labelledby="sec-promos">
                    <div className="cat-block-head">
                        <span className="cat-block-tag">Promociones activas</span>
                        <h2 id="sec-promos" className="cat-block-title">
                            Elige tu promo
                        </h2>
                        <p className="cat-block-slogan">
                            Estructura lista: mañana cargamos las promos definitivas y sus fotos.
                        </p>
                    </div>

                    <div className="plancha-grid">
                        {PROMO_LIST.map((promo) => (
                            <article
                                key={promo.id}
                                className={`fire-neon-card ${
                                    promo.featured ? "fire-neon-card--featured" : ""
                                }`}
                            >
                                {promo.featured && (
                                    <div className="featured-flame-crest" aria-hidden="true">
                                        <FlamingBurgerSvg size={42} />
                                    </div>
                                )}

                                <div
                                    className="photo-frame-slot"
                                    data-photo-slot={promo.id}
                                    aria-label={`Marco vacío listo para foto de ${promo.name}`}
                                >
                                    <span className="slot-badge">{promo.badge}</span>
                                    <span className="slot-camera-ring" aria-hidden="true">
                    + FOTO PROMO
                  </span>
                                    <span className="slot-hint">Espacio reservado ({promo.id})</span>
                                </div>

                                <div className="card-content">
                                    <h3 className="card-name">{promo.name}</h3>
                                    <p className="card-slogan">“{promo.slogan}”</p>
                                    <p className="card-desc">{promo.description}</p>

                                    <div className="card-tags">
                                        {promo.tags.map((tag) => (
                                            <span key={tag} className="card-tag">
                        {tag}
                      </span>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        className="card-order-btn"
                                        onClick={() => onSelectPromo?.(promo)}
                                    >
                                        Quiero esta promo
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Acceso rápido al catálogo completo */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <button
                        type="button"
                        className="catalogo-back-btn"
                        onClick={onOpenCatalog}
                    >
                        Ver el catálogo completo →
                    </button>
                </div>
            </div>
        </section>
    );
}