import "../styles/AcercaPage.css";

const STORY_BLOCKS = [
    {
        id: "origen",
        tag: "01 • El origen",
        slogan: "De los gráficos de Economía directo a la plancha",
        text: "Todo comenzó entre gráficos de oferta y demanda, apuntes de macroeconomía y el hambre real que ataca después de una jornada interminable en la universidad. Como estudiante de Economía en Tokio, pasaba horas analizando cómo nacen y escalan los grandes mercados, hasta que una noche, cocinando en mi pequeño departamento, entendí que la mejor teoría no sirve de nada si no se lleva a la práctica con las manos en la plancha. Así nació I want my hamburger: de la pasión universitaria por crear algo propio, honesto y tan brutalmente sabroso que te haga olvidar los parciales por un momento.",
    },
    {
        id: "equipo",
        tag: "02 • Comunidad en movimiento",
        slogan: "Del bolso térmico al boca a boca universitario",
        text: "Al principio cocinaba solo para mis amigos de facultad, cargando las hamburguesas en un bolso térmico sellado para que llegaran calientes y jugosas como recién salidas del fuego. Pero el boca a boca explotó más rápido que cualquier modelo económico. Hoy, cuando la demanda se dispara o llegan los días sin clases donde lanzamos nuestras promos más fuertes, cuento con un grupo increíble de compañeros de universidad que se suman como colaboradores; ellos me ayudan a organizar los pedidos, cargar bolsos extra y hacer que cada entrega llegue a tiempo a los grupos de estudio y vecinos.",
    },
    {
        id: "identidad",
        tag: "03 • Fusión Tokio",
        slogan: "Detalle japonés, alma artesanal: aquí las delicias no envidian",
        text: "Vivir en Tokio también nos dio un impulso único: ver cada día a turistas de todo el mundo recorriendo la ciudad y mezclándose con las costumbres locales nos empujó a innovar sin miedo. Empezamos a cruzar la técnica clásica de la hamburguesa artesanal con la obsesión japonesa por el detalle y el sabor —desde pan suave recién horneado y toques de salsa teriyaki o yuzu, hasta opciones que van desde cortes de vacuno bien sellados hasta alternativas veganas pensadas para cualquier paladar. Porque aquí las delicias no envidian: cada receta tiene identidad propia y se prepara desde casa con higiene absoluta y cariño real.",
    },
];

export default function AcercaPage({ onGoHome, onOpenCatalog }) {
    return (
        <section className="acerca-page" aria-label="Acerca de nosotros">
            <header className="acerca-header">
                <button type="button" className="acerca-back-btn" onClick={onGoHome}>
                    ← Volver al inicio
                </button>

                <h1 className="acerca-title">Acerca de nosotros</h1>
                <p className="acerca-subtitle">
                    Hecho a fuego real, de estudiante a estudiante.
                </p>
                <span className="acerca-fire-divider" aria-hidden="true" />
            </header>

            <div className="acerca-story-flow">
                {STORY_BLOCKS.map((block, index) => (
                    <div key={block.id} className="acerca-block-wrapper">
                        {/* Eslogan corto intercalado antes de cada bloque */}
                        <div className="acerca-slogan-strip">
                            <span className="acerca-tag">{block.tag}</span>
                            <h2 className="acerca-slogan">{block.slogan}</h2>
                        </div>

                        <article className="acerca-card">
                            <p className="acerca-paragraph">{block.text}</p>
                        </article>

                        {/* Separador de fuego sutil entre bloques */}
                        {index < STORY_BLOCKS.length - 1 && (
                            <span className="acerca-mini-flame" aria-hidden="true" />
                        )}
                    </div>
                ))}

                {/* Cierre destacado: meta del carrito en 1 año */}
                <aside className="acerca-goal-box" aria-label="Nuestra meta">
                    <span className="acerca-goal-label">NUESTRA META EN 1 AÑO</span>
                    <h2 className="acerca-goal-slogan">
                        Cada hamburguesa nos acerca a nuestro propio carrito
                    </h2>
                    <p className="acerca-goal-text">
                        Cada compra que haces hoy no va a una cadena fría, sino directo a
                        nuestra meta de inaugurar nuestro propio carrito de comida en un año.
                    </p>

                    <button
                        type="button"
                        className="acerca-cta-btn"
                        onClick={onOpenCatalog}
                    >
                        Ver el catálogo completo
                    </button>
                </aside>
            </div>
        </section>
    );
}