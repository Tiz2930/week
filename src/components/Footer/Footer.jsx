import "./Footer.css"

const FOOTER_LINKS = [
    { label: "El espacio", href: "#espacio" },
    { label: "Cuotas", href: "#planes" },
    { label: "Tienda", href: "#tienda" },
    {
        label: "WhatsApp",
        href: "https://wa.me/542284239409",
        external: true,
    },
];

export default function Footer({
    brand = "week",
    subtitle = "health & training — Olavarría",
    links = FOOTER_LINKS,
    copy = "© 2026 week.fit · Week Gym",
}) {
    return (
        <footer className="site-footer">
            <div className="container footer-inner">
                <div className="footer-brand">
                    <span className="logo-wordmark logo-wordmark--dark">{brand}</span>
                    <p>{subtitle}</p>
                </div>

                <nav className="footer-links" aria-label="Navegación del pie de página">
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            {...(link.external
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <p className="footer-copy">{copy}</p>
            </div>
        </footer>
    );
}