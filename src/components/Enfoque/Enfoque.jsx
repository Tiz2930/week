import "./Enfoque.css";

const ESPACIO_SPECS = [
    {
        id: "fuerza",
        title: "Sala de musculación y fuerza",
        description: "Equipamiento calibrado para progresión real de cargas.",
    },
    {
        id: "suplementacion",
        title: "Suplementación en el local",
        description:
            "Proteínas, creatinas y pre-entrenos listos para retirar al terminar tu turno.",
    },
    {
        id: "indumentaria",
        title: "Indumentaria propia",
        description:
            "Remeras oversize y accesorios diseñados para bancarse el entrenamiento diario.",
    },
];

export default function EspacioSection({
    id = "espacio",
    indexLabel = "01 / ENFOQUE",
    heading = "Entrenar bien no necesita excusas ni clutter visual.",
    specs = ESPACIO_SPECS,
}) {
    return (
        <section className="editorial-section" id={id}>
            <div className="container editorial-grid">
                <div className="editorial-left">
                    <span className="section-index">{indexLabel}</span>
                    <h2>{heading}</h2>
                </div>

                <div className="editorial-right">
                    <p>
                        En <strong>week</strong> construimos un espacio pensado para quienes entrenan en serio o
                        quieren empezar con una base sólida. Horario corrido de lunes a viernes para que no
                        dependas del reloj.
                    </p>

                    <ul className="specs-list">
                        {specs.map((spec) => (
                            <li key={spec.id}>
                                <span className="spec-title">{spec.title}</span>
                                <span className="spec-desc">{spec.description}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}