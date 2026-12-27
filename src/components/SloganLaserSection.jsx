import "../styles/SloganLaserSection.css";

function HotArrow() {
    return (
        <div className="slogan-arrow" aria-hidden="true">
            <svg
                width="54"
                height="54"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <line x1="12" y1="4" x2="12" y2="19" />
                <polyline points="6 13 12 19 18 13" />
            </svg>
        </div>
    );
}

export default function SloganLaserSection({ onOpenCatalog }) {
    return (
        <section className="slogan-section" aria-label="Presentación del negocio">
            <div className="slogan-content">
                <h2 className="slogan-title">
                    Conócenos más, tenemos un gusto hamburguesero
                </h2>

                {/* Flecha 1 + Recuadro 1: Enfoque universitario y antojo */}
                <HotArrow />

                <article className="laser-frame" aria-label="Nuestra historia y enfoque">
                    <div className="laser-core">
                        <p className="laser-lead">
                            Prueba estas deliciosas hamburguesas hechas por un universitario
                            que te entiende.
                        </p>
                        <p className="laser-body">
                            Sabor de verdad pensado para salvarte el día cuando más aprieta el
                            hambre. No importa qué tan lejos estés: haz que esta hamburguesa
                            te alcance directo hasta la boca.
                        </p>
                    </div>
                </article>

                {/* Flecha 2 reciclada + Recuadro 2 reciclado: Variedad y promos */}
                <HotArrow />

                <article className="laser-frame" aria-label="Variedad y promociones">
                    <div className="laser-core">
                        <p className="laser-lead">
                            Harta variedad, promos y elecciones para ese paladar profesional.
                        </p>
                        <p className="laser-body">
                            Desde tus clásicos pedidos de vacuno hasta opciones veganas llenas
                            de sabor: aquí solo falta que escojas, pidas y llegan.
                        </p>
                    </div>
                </article>

                {/* Flecha 3 + Recuadro final interactivo hacia el Catálogo */}
                <HotArrow />

                <button
                    type="button"
                    className="laser-frame laser-frame--cta"
                    onClick={onOpenCatalog}
                    aria-label="Atrévete a revisar el menú y abrir el catálogo completo"
                >
          <span className="laser-core laser-core--cta">
            <span className="cta-menu-phrase">Atrévete a revisar el menú</span>
            <span className="cta-fire-underline" aria-hidden="true" />
          </span>
                </button>
            </div>
        </section>
    );
}