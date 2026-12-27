import "../styles/LavaFooter.css";

export default function LavaFooter() {
    const email = "ca.palaciosc@duocuc.cl";
    const subject = encodeURIComponent("Consulta - I want my burger");
    const body = encodeURIComponent(
        "Hola! Te saludo desde la página de I want my burger. Te escribo para preguntarte por..."
    );

    // Enlace directo para abrir el redactor de Gmail en el navegador
    const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

    return (
        <footer className="lava-footer" aria-label="Enlaces de contacto y redes">
            <div className="lava-footer-divider" />

            <div className="lava-container">
                <p className="lava-footer-text">SÍGUENOS Y RESERVA</p>

                <div className="lava-icons-group">
                    {/* INSTAGRAM (sin enlace externo por ahora) */}
                    <button
                        type="button"
                        className="lava-btn"
                        aria-label="Instagram (próximamente)"
                    >
                        <svg viewBox="0 0 24 24" className="lava-svg">
                            <rect x="2" y="2" width="20" height="20" rx="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                        <span className="lava-tooltip">Instagram (pronto)</span>
                    </button>

                    {/* GMAIL WEB (ABRE EN PESTAÑA NUEVA CON MENSAJE PREDETERMINADO) */}
                    <a
                        href={gmailWebUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lava-btn"
                        aria-label="Contactar por Gmail Web"
                    >
                        <svg viewBox="0 0 24 24" className="lava-svg">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                        <span className="lava-tooltip">Contáctame</span>
                    </a>

                    {/* TIKTOK (sin enlace externo por ahora) */}
                    <button
                        type="button"
                        className="lava-btn"
                        aria-label="TikTok (próximamente)"
                    >
                        <svg viewBox="0 0 24 24" className="lava-svg">
                            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5h-1a4 4 0 0 1-4-4V4H9z" />
                        </svg>
                        <span className="lava-tooltip">TikTok (pronto)</span>
                    </button>
                </div>

                <p className="lava-copyright">
                    © {new Date().getFullYear()} I want my burger • Hecho por y para amantes de las hamburguesas 🍔
                </p>
            </div>
        </footer>
    );
}