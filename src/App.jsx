import HeroBurger from "./components/HeroBurger";
import ScrollThermometer from "./components/ScrollThermometer";

export default function App() {
    return (
        <main>
            <ScrollThermometer />
            <HeroBurger />

            {/* Sección temporal solo para que puedas bajar y probar el termómetro */}
            <section style={{ minHeight: "180vh", padding: "3rem" }}>
                <h2>Aquí irá el menú de hamburguesas</h2>
            </section>
        </main>
    );
}