import { useState } from "react";
import "../styles/CatalogoPage.css";

/* =========================================================
   DATOS DEL MENÚ (CON ESLÓGANES Y DETALLE UNIVERSITARIO)
   ========================================================= */
const PLACHA_BURGERS = [
    {
        id: "chanco-gold",
        badge: "Casera",
        name: "La Chanco Gold",
        slogan: "Sello casero, queso al centro y oro líquido en cada mordida.",
        description:
            "Hamburguesa casera bien cocinada a la plancha, rellena con queso chanco fundido al medio, bañada en salsa Carolina Gold y con poquitos pepinillos picados por dentro para darle ese toque ácido justo que te hace pedir otra.",
        tags: ["Bien cocida", "Queso chanco", "Carolina Gold"],
        featured: false,
    },
    {
        id: "doble-fundida-bbq",
        badge: "Doble • Fuego Alto",
        name: "Doble Fundida BBQ",
        slogan: "Dos pisos de carne y cheddar derretido para borrar cualquier parcial.",
        description:
            "Base de hamburguesa a la plancha, cama fresca de lechuga con tomate y nuestra mezcla adictiva de salsa BBQ con mayo; coronada con una segunda hamburguesa y doble queso cheddar derretido y bien fundido encima.",
        tags: ["Doble carne", "Doble cheddar", "BBQ + Mayo"],
        featured: true,
    },
    {
        id: "aros-honey-bbq",
        badge: "Crocante",
        name: "Aros Crunch & Honey BBQ",
        slogan: "Cruje primero, enamora después.",
        description:
            "Hamburguesa jugosa acompañada de aros de cebolla fritos bien crujientes, cruce perfecto entre salsa BBQ ahumada y mostaza de miel dulce, equilibrado con lechuga fresca.",
        tags: ["Aros fritos", "Mostaza de miel", "BBQ"],
        featured: false,
    },
    {
        id: "italiana-merken",
        badge: "Clásica con Patada",
        name: "La Italiana Merkén",
        slogan: "La favorita de siempre, ahora con humo y picor del bueno.",
        description:
            "Nuestra versión brava de la italiana: hamburguesa recién salida del fuego, palta cremosa, tomate fresco y mayo merkén casera que levanta el sabor sin tapar nada.",
        tags: ["Palta", "Tomate", "Mayo merkén"],
        featured: false,
    },
    {
        id: "teriyaki-bacon-crunch",
        badge: "Fusión BBQ",
        name: "Teriyaki Bacon Crunch",
        slogan: "Tocino a la plancha, aros crujientes y salsa que se pega al alma.",
        description:
            "Hamburguesa con tiras de tocino dorado, aros de cebolla fritos y una mezcla golosa de salsa teriyaki con un toque ahumado de BBQ.",
        tags: ["Tocino", "Aros fritos", "Teriyaki + BBQ"],
        featured: false,
    },
    {
        id: "doble-teriyaki-bacon",
        badge: "Doble • Modo Bestia",
        name: "Doble Teriyaki Bacon Crunch",
        slogan: "Si una te deja feliz, la doble te reinicia la semana.",
        description:
            "Todo el poder de la Teriyaki Bacon Crunch elevado al doble: doble hamburguesa a la plancha, tocino crujiente, aros de cebolla fritos y extra baño de salsa teriyaki con toque BBQ para hambre seria.",
        tags: ["Doble plancha", "Extra tocino", "Teriyaki + BBQ"],
        featured: true,
    },
];

const TOKIO_VEGGIE_BURGERS = [
    {
        id: "tokyo-whopper",
        badge: "Edición Tokio",
        name: "Tokyo Whopper",
        slogan: "El gigante parrillero que aprendió los secretos de Japón.",
        description:
            "Nuestro Whopper adaptado a Tokio: hamburguesa grande a la parrilla con lechuga crocante, tomate fresco, cebolla suave y un cruce nipón entre mayo japonesa cremosa y un toque sutil de glaseado umami.",
        tags: ["Parrilla", "Estilo Japón", "Tamaño pro"],
    },
    {
        id: "katsu-burger",
        badge: "Crujiente Japonés",
        name: "Katsu Burger",
        slogan: "Panko dorado que suena en toda la sala.",
        description:
            "Inspirada en las calles de Tokio: corte empanizado en panko ultra crujiente por fuera y jugoso por dentro, con repollo fino fresco y salsa tonkatsu intensa en pan suave.",
        tags: ["Panko", "Salsa Tonkatsu", "Ultra crunch"],
    },
    {
        id: "rice-burger",
        badge: "Sin Pan Tradicional",
        name: "Tokyo Rice Burger",
        slogan: "Dos discos tostados de arroz japonés abrazando el mejor relleno.",
        description:
            "Sustituye el pan tradicional por dos discos compactos y tostados de arroz japonés bien sellados. Preparada en versión hamburguesa y también adaptable a rellenos clásicos como carne yakiniku, pollo teriyaki o mariscos.",
        tags: ["Arroz tostado", "Hamburguesa", "Yakiniku / Teriyaki / Mariscos"],
        options: ["Hamburguesa", "Carne Yakiniku", "Pollo Teriyaki", "Mariscos"],
    },
    {
        id: "veggie-lenteja",
        badge: "100% Vegetariana",
        name: "Veggie Lenteja Full",
        slogan: "Cero carne, cien por ciento actitud hamburguesera.",
        description:
            "Hamburguesa casera de lentejas bien condimentada y dorada a la plancha, acompañada de mayonesa, queso fundido, lechuga fresca, tomate, cebolla morada crujiente y pepinillos.",
        tags: ["Lentejas caseras", "Queso", "Full vegetales"],
    },
];

const SIDES_ITEMS = [
    {
        id: "papas-fritas",
        badge: "Clásico Obligatorio",
        name: "Papas Fritas",
        slogan: "Doradas, calientes y listas para robarle al compañero.",
        description:
            "Papas fritas crujientes por fuera y suaves por dentro, recién sacadas y listas para acompañar cualquier hamburguesa en el bolso térmico.",
        sizes: ["Pequeño", "Mediano", "XL"],
    },
    {
        id: "papas-con-chile",
        badge: "Con Chispa",
        name: "Papas con Chile",
        slogan: "Para los que piden sabor con fuego real.",
        description:
            "Nuestras papas fritas bañadas con sazonador de chile bien marcado: picor sabroso y adictivo disponible en los tres tamaños para compartir o devorar solo.",
        sizes: ["Pequeño", "Mediano", "XL"],
    },
    {
        id: "pollo-bbq",
        badge: "Picoteo Brava",
        name: "Pollo con BBQ",
        slogan: "Bocados jugosos glaseados que desaparecen al vuelo.",
        description:
            "Trozos de pollo dorados y bien bañados en nuestra salsa BBQ ahumada. Escoge tu tamaño ideal según cuánta hambre traigas después de clases.",
        sizes: ["Pequeño", "Mediano", "XL"],
    },
];

const DRINKS_ITEMS = [
    {
        id: "coca-cola",
        badge: "Lata Fría",
        name: "Coca-Cola",
        slogan: "El clásico helado que nunca falla con una doble.",
        description: "Lata bien fría para cortar la intensidad de la plancha.",
    },
    {
        id: "fanta",
        badge: "Lata Fría",
        name: "Fanta",
        slogan: "Burbujas naranjas al ritmo de nuestra llama.",
        description: "Lata refrescante, dulce y chispeante para acompañar tus papas.",
    },
    {
        id: "tes-japoneses",
        badge: "Tés de Tokio",
        name: "Latas de Té Japonés",
        slogan: "Tres hojas de Japón para bajar revoluciones con estilo.",
        description:
            "Escoge tu lata favorita entre Sencha (verde clásico fresco), Rich Matcha (intenso y aromático) o Genmaicha (té verde con arroz tostado).",
        options: ["Sencha", "Rich Matcha", "Genmaicha"],
    },
    {
        id: "pocari-sweat",
        badge: "Vending Tokio",
        name: "Pocari Sweat",
        slogan: "Recarga oficial después de sobrevivir al día universitario.",
        description:
            "La bebida isotónica japonesa más querida: ligera, cítrica suave y ultra refrescante.",
    },
    {
        id: "calpis-water",
        badge: "Vending Tokio",
        name: "Calpis Water",
        slogan: "Dulce, suave y diferente a todo lo que probaste.",
        description:
            "Clásico japonés de sabor lácteo ligero y toque ácido muy refrescante.",
    },
    {
        id: "boss-coffee",
        badge: "Vending Tokio",
        name: "Suntory Boss Coffee",
        slogan: "Energía japonesa en lata para noches largas de estudio.",
        description:
            "Café japonés en lata listo para tomar, con cuerpo balanceado y aroma tostado.",
    },
    {
        id: "melon-soda",
        badge: "Vending Tokio",
        name: "Melon Soda",
        slogan: "Verde neón, burbujeante y 100% espíritu arcade de Tokio.",
        description:
            "Soda japonesa de melón dulce y chispeante, el match más divertido del menú.",
    },
];

/* =========================================================
   ELEMENTOS FLOTANTES ALEATORIOS (BROCHETAS + HAMBURGUESAS EN LLAMAS)
   ========================================================= */
const RANDOM_SKEWERS = [
    { id: "sk-1", top: "6%", left: "3%", rotate: -26, size: 54 },
    { id: "sk-2", top: "19%", right: "4%", rotate: 34, size: 58 },
    { id: "sk-3", top: "38%", left: "2%", rotate: 20, size: 48 },
    { id: "sk-4", top: "55%", right: "3%", rotate: -32, size: 54 },
    { id: "sk-5", top: "74%", left: "4%", rotate: -18, size: 50 },
    { id: "sk-6", top: "89%", right: "5%", rotate: 26, size: 52 },
];

const DISTINCT_FLAMING_BURGERS = [
    { id: "fb-1", top: "12%", right: "7%", rotate: 11, size: 62 },
    { id: "fb-2", top: "47%", left: "5%", rotate: -12, size: 58 },
    { id: "fb-3", top: "81%", right: "8%", rotate: 8, size: 60 },
];

const CATEGORIES = [
    { id: "todo", label: "Todo el menú" },
    { id: "plancha", label: "Plancha & Dobles" },
    { id: "tokio", label: "Fusión Tokio & Veggie" },
    { id: "acompanamientos", label: "Papas & Pollo BBQ" },
    { id: "bebidas", label: "Latas & Tokio Drinks" },
];

/* =========================================================
   SVGS PERSONALIZADOS: BROCHETA Y HAMBURGUESA CON FUEGO ENCIMA
   ========================================================= */
function SkewerSvg({ size = 52 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            className="cat-skewer-svg"
            aria-hidden="true"
        >
            <line
                x1="10"
                y1="54"
                x2="56"
                y2="8"
                stroke="#d9a066"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <rect
                x="17"
                y="37"
                width="13"
                height="9"
                rx="4"
                transform="rotate(-45 23.5 41.5)"
                fill="#7a2e14"
                stroke="#ff7b00"
                strokeWidth="1.2"
            />
            <rect
                x="27"
                y="27"
                width="13"
                height="9"
                rx="4"
                transform="rotate(-45 33.5 31.5)"
                fill="#9e3c16"
                stroke="#ff9429"
                strokeWidth="1.2"
            />
            <rect
                x="37"
                y="17"
                width="13"
                height="9"
                rx="4"
                transform="rotate(-45 43.5 21.5)"
                fill="#7a2e14"
                stroke="#ff7b00"
                strokeWidth="1.2"
            />
            <circle cx="29" cy="36" r="2.3" fill="#ffe600" />
            <circle cx="39" cy="26" r="2.3" fill="#ff3c00" />
        </svg>
    );
}

function FlamingBurgerSvg({ size = 56, className = "" }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 72 72"
            className={`flaming-burger-svg ${className}`}
            aria-hidden="true"
        >
            {/* Fuego vivo encima del pan */}
            <path
                d="M36 4 C40 12, 48 13, 46 23 C49 19, 54 20, 52 28 C44 26, 28 26, 20 28 C18 20, 23 19, 26 23 C24 13, 32 12, 36 4 Z"
                fill="#ff3c00"
            />
            <path
                d="M36 10 C39 16, 43 18, 42 25 C38 24, 34 24, 30 25 C29 18, 33 16, 36 10 Z"
                fill="#ffe600"
            />
            {/* Pan superior */}
            <path d="M14 39 C14 27, 58 27, 58 39 Z" fill="#ff9429" />
            <circle cx="26" cy="33" r="1.4" fill="#ffe600" />
            <circle cx="36" cy="31" r="1.4" fill="#ffe600" />
            <circle cx="46" cy="33" r="1.4" fill="#ffe600" />
            {/* Queso fundido */}
            <path d="M13 41 H59 L52 47 L45 43 L36 48 L27 43 L20 47 Z" fill="#ffe600" />
            {/* Carne a la plancha */}
            <rect
                x="12"
                y="47"
                width="48"
                height="9"
                rx="4.5"
                fill="#7a240e"
                stroke="#ff5500"
                strokeWidth="1.2"
            />
            {/* Pan inferior */}
            <path
                d="M15 58 H57 V61 C57 64, 54 66, 51 66 H21 C18 66, 15 64, 15 61 Z"
                fill="#d96b14"
            />
        </svg>
    );
}

/* =========================================================
   COMPONENTE REUTILIZABLE: MARCO VACÍO PARA FOTO
   ========================================================= */
function PhotoFrameSlot({ id, badge, name, tall = false }) {
    return (
        <div
            className={`photo-frame-slot ${tall ? "photo-frame-slot--tall" : ""}`}
            data-photo-slot={id}
            aria-label={`Marco vacío listo para foto de ${name}`}
        >
            <span className="slot-badge">{badge}</span>
            <span className="slot-camera-ring" aria-hidden="true">
                + FOTO
            </span>
            <span className="slot-hint">Espacio reservado ({id})</span>
            {/* Cuando agregues tu foto, reemplaza el texto de arriba por:
                <img src={tuImagen} alt={name} className="slot-img" /> */}
        </div>
    );
}

/* =========================================================
   PÁGINA PRINCIPAL DEL CATÁLOGO
   ========================================================= */
export default function CatalogoPage({ onGoHome, onOpenPromo, onSelectItem }) {
    const [activeCategory, setActiveCategory] = useState("todo");
    const [selectedSizes, setSelectedSizes] = useState({
        "papas-fritas": "Mediano",
        "papas-con-chile": "Mediano",
        "pollo-bbq": "Mediano",
    });
    const [selectedVariants, setSelectedVariants] = useState({
        "rice-burger": "Hamburguesa",
        "tes-japoneses": "Sencha",
    });

    const handleSizePick = (itemId, size) => {
        setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
    };

    const handleVariantPick = (itemId, variant) => {
        setSelectedVariants((prev) => ({ ...prev, [itemId]: variant }));
    };

    const showSection = (sectionKey) =>
        activeCategory === "todo" || activeCategory === sectionKey;

    return (
        <section className="catalogo-page" aria-label="Catálogo completo">
            {/* Capa decorativa sobre el fondo: brochetas aleatorias + hamburguesas con fuego */}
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

            {/* Encabezado del catálogo */}
            <header className="catalogo-header">
                <button
                    type="button"
                    className="catalogo-back-btn"
                    onClick={onGoHome}
                >
                    ← Volver al inicio
                </button>

                <div className="catalogo-hero-emblem">
                    <FlamingBurgerSvg size={68} className="header-flaming-icon" />
                    <h1 className="catalogo-title">Catálogo completo</h1>
                </div>

                <p className="catalogo-subtitle">
                    Plancha universitaria, cruce con Tokio y marcos listos para tus fotos.
                    Escoge tu favorita antes de que vuele el bolso térmico.
                </p>
                <span className="catalogo-fire-line" aria-hidden="true" />

                {/* Botón llamativo (solo letra) con 2 flechas apuntando a Promos */}
                <button
                    type="button"
                    className="promo-arrows-btn"
                    onClick={onOpenPromo}
                    aria-label="Ir a promociones para hamburgueseros de verdad"
                >
                    <span className="promo-arrow promo-arrow--left" aria-hidden="true">
                        <svg
                            width="30"
                            height="30"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="3" y1="12" x2="20" y2="12" />
                            <polyline points="14 6 20 12 14 18" />
                        </svg>
                    </span>

                    <span className="promo-arrows-text">
                        Promociones para hamburgueseros de verdad
                    </span>

                    <span className="promo-arrow promo-arrow--right" aria-hidden="true">
                        <svg
                            width="30"
                            height="30"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="21" y1="12" x2="4" y2="12" />
                            <polyline points="10 6 4 12 10 18" />
                        </svg>
                    </span>
                </button>

                {/* Filtros rápidos */}
                <nav className="catalogo-filters" aria-label="Filtrar categorías">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            className={`filter-pill ${activeCategory === cat.id ? "is-active" : ""}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </nav>
            </header>

            <div className="catalogo-sections-wrap">
                {/* =====================================================
                    BLOQUE 1: PLANCHA & DOBLES (GRILLA VARIADA CON DESTACADAS)
                    ===================================================== */}
                {showSection("plancha") && (
                    <section className="cat-block" aria-labelledby="sec-plancha">
                        <div className="cat-block-head">
                            <span className="cat-block-tag">01 • Directo de la plancha</span>
                            <h2 id="sec-plancha" className="cat-block-title">
                                Clásicas Bravas &amp; Dobles
                            </h2>
                            <p className="cat-block-slogan">
                                Fuego alto, queso fundido y salsas sin miedo.
                            </p>
                        </div>

                        <div className="plancha-grid">
                            {PLACHA_BURGERS.map((item) => (
                                <article
                                    key={item.id}
                                    className={`fire-neon-card ${
                                        item.featured ? "fire-neon-card--featured" : ""
                                    }`}
                                >
                                    {item.featured && (
                                        <div className="featured-flame-crest" aria-hidden="true">
                                            <FlamingBurgerSvg size={42} />
                                        </div>
                                    )}

                                    <PhotoFrameSlot
                                        id={item.id}
                                        badge={item.badge}
                                        name={item.name}
                                    />

                                    <div className="card-content">
                                        <h3 className="card-name">{item.name}</h3>
                                        <p className="card-slogan">“{item.slogan}”</p>
                                        <p className="card-desc">{item.description}</p>

                                        <div className="card-tags">
                                            {item.tags.map((tag) => (
                                                <span key={tag} className="card-tag">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <button
                                            type="button"
                                            className="card-order-btn"
                                            onClick={() => onSelectItem?.(item)}
                                        >
                                            Quiero esta en mi pedido
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {/* =====================================================
                    BLOQUE 2: FUSIÓN TOKIO & VEGGIE (TARJETAS DIVIDIDAS HORIZONTALES)
                    ===================================================== */}
                {showSection("tokio") && (
                    <section className="cat-block" aria-labelledby="sec-tokio">
                        <div className="cat-block-head">
                            <span className="cat-block-tag">02 • Inspiración Tokio &amp; Veggie</span>
                            <h2 id="sec-tokio" className="cat-block-title">
                                Especiales de la Casa
                            </h2>
                            <p className="cat-block-slogan">
                                Cruce japonés, crocancia real y opción vegetariana que compite de tú a tú.
                            </p>
                        </div>

                        <div className="split-cards-grid">
                            {TOKIO_VEGGIE_BURGERS.map((item) => {
                                const chosenVariant = selectedVariants[item.id];
                                return (
                                    <article
                                        key={item.id}
                                        className="fire-neon-card fire-neon-card--split"
                                    >
                                        <PhotoFrameSlot
                                            id={item.id}
                                            badge={item.badge}
                                            name={item.name}
                                        />

                                        <div className="card-content">
                                            <h3 className="card-name">{item.name}</h3>
                                            <p className="card-slogan">“{item.slogan}”</p>
                                            <p className="card-desc">{item.description}</p>

                                            {item.options ? (
                                                <div className="option-selector">
                                                    <span className="option-label">Elige relleno:</span>
                                                    <div className="option-pills">
                                                        {item.options.map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                className={`mini-pill ${
                                                                    chosenVariant === opt ? "is-selected" : ""
                                                                }`}
                                                                onClick={() => handleVariantPick(item.id, opt)}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="card-tags">
                                                    {item.tags.map((tag) => (
                                                        <span key={tag} className="card-tag">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                className="card-order-btn"
                                                onClick={() =>
                                                    onSelectItem?.({
                                                        ...item,
                                                        selectedVariant: chosenVariant,
                                                    })
                                                }
                                            >
                                                {chosenVariant
                                                    ? `Pedir (${chosenVariant})`
                                                    : "Agregar al pedido"}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* =====================================================
                    BLOQUE 3: PAPAS & POLLO BBQ (TAMAÑOS PEQUEÑO / MEDIANO / XL)
                    ===================================================== */}
                {showSection("acompanamientos") && (
                    <section className="cat-block" aria-labelledby="sec-sides">
                        <div className="cat-block-head">
                            <span className="cat-block-tag">03 • Para acompañar o compartir</span>
                            <h2 id="sec-sides" className="cat-block-title">
                                Papas &amp; Pollo BBQ
                            </h2>
                            <p className="cat-block-slogan">
                                Escoge tu tamaño: Pequeño para el antojo, Mediano para cumplir, XL para valientes.
                            </p>
                        </div>

                        <div className="sides-grid">
                            {SIDES_ITEMS.map((item) => {
                                const chosenSize = selectedSizes[item.id] || "Mediano";
                                return (
                                    <article
                                        key={item.id}
                                        className="fire-neon-card fire-neon-card--side"
                                    >
                                        <PhotoFrameSlot
                                            id={item.id}
                                            badge={item.badge}
                                            name={item.name}
                                        />

                                        <div className="card-content">
                                            <h3 className="card-name">{item.name}</h3>
                                            <p className="card-slogan">“{item.slogan}”</p>
                                            <p className="card-desc">{item.description}</p>

                                            <div className="option-selector">
                                                <span className="option-label">Tamaño:</span>
                                                <div className="option-pills">
                                                    {item.sizes.map((size) => (
                                                        <button
                                                            key={size}
                                                            type="button"
                                                            className={`mini-pill ${
                                                                chosenSize === size ? "is-selected" : ""
                                                            }`}
                                                            onClick={() => handleSizePick(item.id, size)}
                                                        >
                                                            {size}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                className="card-order-btn"
                                                onClick={() =>
                                                    onSelectItem?.({ ...item, selectedSize: chosenSize })
                                                }
                                            >
                                                Pedir tamaño {chosenSize}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* =====================================================
                    BLOQUE 4: VITRINA DE LATAS & BEBIDAS DE TOKIO
                    ===================================================== */}
                {showSection("bebidas") && (
                    <section className="cat-block" aria-labelledby="sec-drinks">
                        <div className="cat-block-head">
                            <span className="cat-block-tag">04 • Directo de la máquina fría</span>
                            <h2 id="sec-drinks" className="cat-block-title">
                                Latas &amp; Bebidas de Tokio
                            </h2>
                            <p className="cat-block-slogan">
                                Baja el fuego de la plancha con clásicos helados o joyitas japonesas en lata.
                            </p>
                        </div>

                        <div className="drinks-grid">
                            {DRINKS_ITEMS.map((drink) => {
                                const chosenTea = selectedVariants[drink.id];
                                return (
                                    <article
                                        key={drink.id}
                                        className="fire-neon-card fire-neon-card--drink"
                                    >
                                        <PhotoFrameSlot
                                            id={drink.id}
                                            badge={drink.badge}
                                            name={drink.name}
                                            tall
                                        />

                                        <div className="card-content">
                                            <h3 className="card-name card-name--compact">
                                                {drink.name}
                                            </h3>
                                            <p className="card-slogan card-slogan--compact">
                                                “{drink.slogan}”
                                            </p>
                                            <p className="card-desc card-desc--compact">
                                                {drink.description}
                                            </p>

                                            {drink.options && (
                                                <div className="option-selector">
                                                    <span className="option-label">Sabor:</span>
                                                    <div className="option-pills">
                                                        {drink.options.map((tea) => (
                                                            <button
                                                                key={tea}
                                                                type="button"
                                                                className={`mini-pill ${
                                                                    chosenTea === tea ? "is-selected" : ""
                                                                }`}
                                                                onClick={() => handleVariantPick(drink.id, tea)}
                                                            >
                                                                {tea}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                className="card-order-btn card-order-btn--compact"
                                                onClick={() =>
                                                    onSelectItem?.({
                                                        ...drink,
                                                        selectedVariant: chosenTea,
                                                    })
                                                }
                                            >
                                                {chosenTea ? `Sumar ${chosenTea}` : "Sumar lata"}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                )}
            </div>
        </section>
    );
}