import "../styles/CatalogoPage.css";

export default function CatalogoPage({ onGoHome }) {
    return (
        <section className="catalogo-page" aria-label="Catálogo completo">
            <div className="catalogo-header">
                <button
                    type="button"
                    className="catalogo-back-btn"
                    onClick={onGoHome}
                >
                    ← Volver al inicio
                </button>

                <h1 className="catalogo-title">Catálogo completo</h1>
                <span className="catalogo-fire-line" aria-hidden="true" />
            </div>

            {/* Espacio vacío listo para agregar las tarjetas del menú */}
            <div className="catalogo-empty-stage" aria-label="Espacio del catálogo" />
        </section>
    );
}