/**
 * Genera posiciones con grilla + jitter para evitar amontonamientos
 * y mantener un reparto aleatorio limpio.
 */
export function generateBurgerItems(count = 18) {
    const cols = 6;
    const rows = Math.ceil(count / cols);
    const cellW = 100 / cols;
    const cellH = 100 / rows;

    const items = [];
    for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);

    const jitterX = (Math.random() - 0.5) * cellW * 0.65;
    const jitterY = (Math.random() - 0.5) * cellH * 0.65;

    const left = Math.min(92, Math.max(2, col * cellW + cellW * 0.5 + jitterX));
    const top = Math.min(90, Math.max(4, row * cellH + cellH * 0.5 + jitterY));

items.push({
    id: i,
    left: `${left.toFixed(1)}%`,
    top: `${top.toFixed(1)}%`,
    size: Math.round(34 + Math.random() * 28),
rotate: Math.round((Math.random() - 0.5) * 44),
opacity: (0.45 + Math.random() * 0.45).toFixed(2),
});
}
    return items;
}