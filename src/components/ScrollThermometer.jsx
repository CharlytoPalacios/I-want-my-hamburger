import { useEffect, useRef, useState } from "react";
import "../styles/ScrollThermometer.css";

function getHeatColor(progress) {
    if (progress < 35) return "#ff9e00"; // Etapa 1: Naranja brillante
    if (progress < 70) return "#ff5400"; // Etapa 2: Naranja intenso
    return "#e60023";                    // Etapa 3: Rojo intenso
}

export default function ScrollThermometer() {
    const [progress, setProgress] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const trackRef = useRef(null);
    const draggingRef = useRef(false);

    useEffect(() => {
        const updateScroll = () => {
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            if (maxScroll <= 0) {
                setProgress(0);
                return;
            }

            const percent = (window.scrollY / maxScroll) * 100;
            setProgress(Math.min(100, Math.max(0, percent)));
        };

        updateScroll();
        window.addEventListener("scroll", updateScroll, { passive: true });
        window.addEventListener("resize", updateScroll);

        return () => {
            window.removeEventListener("scroll", updateScroll);
            window.removeEventListener("resize", updateScroll);
        };
    }, []);

    const scrollToPointer = (clientY) => {
        const track = trackRef.current;
        if (!track) return;

        const rect = track.getBoundingClientRect();
        const offsetY = clientY - rect.top;
        const ratio = Math.min(1, Math.max(0, offsetY / rect.height));
        const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;

        window.scrollTo({
            top: ratio * maxScroll,
            behavior: "auto", // Movimiento inmediato al sostener y deslizar
        });
    };

    const handlePointerDown = (e) => {
        e.preventDefault();
        draggingRef.current = true;
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        scrollToPointer(e.clientY);
    };

    const handlePointerMove = (e) => {
        if (!draggingRef.current) return;
        scrollToPointer(e.clientY);
    };

    const handlePointerUp = (e) => {
        if (!draggingRef.current) return;
        draggingRef.current = false;
        setIsDragging(false);

        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }
    };

    const heatColor = getHeatColor(progress);

    return (
        <aside
            className="thermo-wrapper"
            aria-label="Indicador de desplazamiento tipo termómetro"
        >
            {/* Tubo del termómetro */}
            <div
                ref={trackRef}
                className={`thermo-track ${isDragging ? "is-dragging" : ""}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                title="Haz clic o mantén presionado y desliza"
            >
                {/* Líquido: se revela progresivamente de naranja a rojo intenso */}
                <div
                    className="thermo-liquid"
                    style={{
                        clipPath: `inset(0 0 ${100 - progress}% 0 round 999px)`,
                    }}
                />

                {/* Rayitas de medición */}
                <div className="thermo-ticks" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                </div>
            </div>

            {/* Bulbo inferior que intensifica su color y brillo al bajar */}
            <div
                className="thermo-bulb"
                style={{
                    backgroundColor: heatColor,
                    boxShadow: `0 0 ${10 + progress * 0.22}px ${heatColor}`,
                }}
            />
        </aside>
    );
}