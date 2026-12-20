import "./Ubicacion.css";

const MAPS_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3190.904627344657!2d-60.32043942507166!3d-36.89262978195642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959445c5774d7e9d%3A0xacc00fe4fd1a248!2sLamadrid%203165%2C%20B7400%20Olavarr%C3%ADa%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1797777638784!5m2!1ses-419!2sar";

const MAPS_LINK_URL = "https://maps.app.goo.gl/qPeupvd86jm2pbvg7";

const LOCATION_DETAILS = [
    {
        key: "Dirección",
        href: MAPS_LINK_URL,
        label: "Ver en Google Maps →",
    },
    {
        key: "Horarios",
        value: (
            <>
                Lunes a Viernes: 07:00 a 22:00
                <br />
                Sábados y Feriados: 09:00 a 14:00
            </>
        ),
    },
    {
        key: "Edad mínima",
        value: "A partir de los 16 años",
    },
    {
        key: "Instagram",
        href: "https://instagram.com/week.fit",
        label: "@week.fit",
    },
    {
        key: "WhatsApp",
        href: "https://wa.me/542284239409",
        label: "+54 9 2284 23-9409",
    },
];

export default function LocationSection({
    id = "ubicacion",
    indexLabel = "04 / VISITÁ WEEK",
    heading = "Lamadrid 3165, Olavarría.",
    description = "Pasá a conocer las instalaciones, retirar tu pedido o consultar por tu primer mes de entrenamiento.",
    details = LOCATION_DETAILS,
    mapSrc = MAPS_EMBED_URL,
    mapTitle = "Mapa de week en Lamadrid 3165, Olavarría",
}) {
    return (
        <section className="location-section" id={id}>
            <div className="container location-grid">
                <div className="location-info">
                    <span className="section-index">{indexLabel}</span>
                    <h2>{heading}</h2>
                    <p>{description}</p>

                    <div className="info-rows">
                        {details.map((item) => (
                            <div className="info-row" key={item.key}>
                                <span className="info-key">{item.key}</span>
                                {item.href ? (
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="info-link"
                                    >
                                        {item.label}
                                    </a>
                                ) : (
                                    <span className="info-val">{item.value}</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="location-visual">
                    <div className="media-frame media-location">
                        <iframe
                            src={mapSrc}
                            title={mapTitle}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}