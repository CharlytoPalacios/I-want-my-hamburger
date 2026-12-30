import "../styles/UbicacionesPage.css";

const LOCATIONS = [
    {
        id: "universidad",
        badge: "Lunes a Viernes",
        title: "Sector Universitario",
        subtitle: "Campus y alrededores",
        spot: "Salidas del metro, bloques de estudio y patios centrales",
        description:
            "Entre bloques de estudio, salidas del metro y patios centrales, donde el hambre aprieta rápido y los cupos del bolso térmico vuelan antes del mediodía.",
    },
    {
        id: "yanaka",
        badge: "Días libres y tardes",
        title: "Barrio de Yanaka",
        subtitle: "Refugio tradicional y cercano",
        spot: "Calles serenas, vecinos y viajeros curiosos",
        description:
            "Nuestro refugio tranquilo lejos del ruido frenético del centro. Es un barrio residencial tradicional, de calles serenas y vecinos cercanos, donde un emprendimiento pequeño puede respirar, conversar cara a cara con cada cliente y, al mismo tiempo, sorprender a los viajeros curiosos que caminan buscando algo auténtico fuera de las rutas turísticas comunes. Aquí es donde los días sin clases brillan con nuestros combos de hamburguesa más bebida y los packs grupales que repartimos junto a mis colaboradores.",
    },
    {
        id: "parque",
        badge: "Punto al aire libre",
        title: "Parque Ueno",
        subtitle: "A pasos de Yanaka y el campus",
        spot: "Senderos, bancas y encuentros de fin de semana",
        description:
            "El punto verde favorito para desconectar después de clases o disfrutar un descanso al aire libre. Ideal para juntarse con amigos, abrir el bolso térmico recién llegado y disfrutar tu hamburguesa caliente bajo los árboles.",
    },
];

/* Posiciones aleatorias fijas para esferas de luz japonesas (orbes voladores) */
const FLOATING_ORBS = [
    { id: "orb-1", left: "8%", size: 22, delay: "0s", duration: "11s" },
    { id: "orb-2", left: "19%", size: 14, delay: "2.5s", duration: "9s" },
    { id: "orb-3", left: "34%", size: 26, delay: "1s", duration: "13s" },
    { id: "orb-4", left: "52%", size: 16, delay: "4s", duration: "10s" },
    { id: "orb-5", left: "69%", size: 24, delay: "1.8s", duration: "12s" },
    { id: "orb-6", left: "83%", size: 15, delay: "3.2s", duration: "9.5s" },
    { id: "orb-7", left: "92%", size: 20, delay: "0.6s", duration: "11.5s" },
];

/* Posiciones aleatorias para brochetas de carne por encima del fondo */
const FLOATING_SKEWERS = [
    { id: "sk-1", top: "14%", left: "6%", rotate: -24, size: 54 },
    { id: "sk-2", top: "28%", right: "7%", rotate: 32, size: 58 },
    { id: "sk-3", top: "54%", left: "4%", rotate: 18, size: 48 },
    { id: "sk-4", top: "72%", right: "5%", rotate: -30, size: 52 },
    { id: "sk-5", top: "86%", left: "12%", rotate: -15, size: 46 },
];

function SkewerSvg({ size }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            className="skewer-svg"
            aria-hidden="true"
        >
            {/* Palillo de bambú */}
            <line
                x1="10"
                y1="54"
                x2="56"
                y2="8"
                stroke="#d9a066"
                strokeWidth="3"
                strokeLinecap="round"
            />
            {/* Trozos de carne asada */}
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
            {/* Detalles de cebollín / pimiento */}
            <circle cx="29" cy="36" r="2.3" fill="#ffe600" />
            <circle cx="39" cy="26" r="2.3" fill="#ff3c00" />
        </svg>
    );
}

function MapPinIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    );
}

export default function UbicacionesPage({ onGoHome, onOpenCatalog }) {
    return (
        <section className="ubicaciones-page" aria-label="Ubicaciones frecuentes">
            {/* Capa decorativa sobre el fondo: esferas de luz japonesas + brochetas */}
            <div className="ubicaciones-ambient-layer" aria-hidden="true">
                {FLOATING_ORBS.map((orb) => (
                    <span
                        key={orb.id}
                        className="jp-light-orb"
                        style={{
                            left: orb.left,
                            width: `${orb.size}px`,
                            height: `${orb.size}px`,
                            animationDelay: orb.delay,
                            animationDuration: orb.duration,
                        }}
                    />
                ))}

                {FLOATING_SKEWERS.map((sk) => (
                    <div
                        key={sk.id}
                        className="floating-skewer"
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
            </div>

            {/* Encabezado principal */}
            <header className="ubicaciones-header">
                <button
                    type="button"
                    className="ubicaciones-back-btn"
                    onClick={onGoHome}
                >
                    ← Volver al inicio
                </button>

                <h1 className="ubicaciones-title">Ubicaciones frecuentes</h1>
                <span className="ubicaciones-fire-divider" aria-hidden="true" />

                {/* Eslogan inspirado en las luces voladoras japonesas */}
                <p className="ubicaciones-flight-slogan">
                    Como luces flotando sobre Tokio, tus pedidos van de vuelo.
                </p>

                <p className="ubicaciones-intro">
                    Nuestra operación independiente se mueve en dos mundos dentro de
                    Tokio, adaptándose al ritmo de las clases y a los días libres:
                </p>
            </header>

            {/* 3 marcos sencillos con pin al medio (estilo colgadero) */}
            <div className="hanging-frames-grid">
                {LOCATIONS.map((loc) => (
                    <article key={loc.id} className="hanging-frame">
                        {/* Pin superior central + cuerda de colgadero */}
                        <div className="frame-hanger" aria-hidden="true">
                            <span className="hanger-pin" />
                            <span className="hanger-cord hanger-cord--left" />
                            <span className="hanger-cord hanger-cord--right" />
                        </div>

                        <div className="frame-body">
                            <div className="frame-top-row">
                                <span className="frame-badge">{loc.badge}</span>
                                <span className="frame-pin-icon">
                  <MapPinIcon />
                </span>
                            </div>

                            <h2 className="frame-title">{loc.title}</h2>
                            <p className="frame-subtitle">{loc.subtitle}</p>

                            <div className="frame-spot-pill">{loc.spot}</div>

                            <p className="frame-description">{loc.description}</p>
                        </div>
                    </article>
                ))}
            </div>

            {/* Cierre motivador con CTA */}
            <aside className="ubicaciones-closing" aria-label="Reserva tu pedido">
                <p className="ubicaciones-closing-text">
                    No importa si vienes saliendo de clases, si eres vecino del barrio o
                    si estás de paso descubriendo la ciudad: reserva tu espacio antes de
                    que se cierre el bolso de hoy y ten tu pedido hamburguesero.
                </p>
                <p className="ubicaciones-closing-punch">
                    Tu hambre manda, nuestra plancha responde.
                </p>

                <button
                    type="button"
                    className="ubicaciones-cta-btn"
                    onClick={onOpenCatalog}
                >
                    Revisar el catálogo
                </button>
            </aside>
        </section>
    );
}