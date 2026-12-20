import React from "react";
import "./WhatsappFloat.css";

const WhatsappFloat = () => {
    const telefono = "542284239409";
    const mensaje =
        "Hola! Vengo de la web de Week. Quisiera consultar por pases, suplementos o merch.";
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar a Week por WhatsApp"
            className="whatsapp-float"
        >
            <span aria-hidden="true" className="whatsapp-float__pulse" />
            <i className="bi bi-whatsapp whatsapp-float__icon" />
        </a>
    );
};

export default WhatsappFloat;