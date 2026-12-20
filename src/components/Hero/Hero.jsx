import React, { useState } from "react";
import "./Hero.css";
import fondoDesktop from "../../assets/FondoDesktop.jpeg";
import fondoMobile from "../../assets/FondoMobile.jpeg";

// Importá las imágenes de cada slide (cambiá los nombres por tus archivos reales)
import slideSala from "../../assets/Rack.jpg";
import slideSuplementos from "../../assets/Suplementos.jpeg";
import slideMerch from "../../assets/Merch.jpeg";

const heroSlides = [
    { label: "SALA DE FUERZA", counter: "01 / 03", img: slideSala },
    { label: "SUPLEMENTOS", counter: "02 / 03", img: slideSuplementos },
    { label: "MERCH WEEK", counter: "03 / 03", img: slideMerch },
];

const Hero = () => {
    const [slideIndex, setSlideIndex] = useState(0);

    const handleNextSlide = () => {
        setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    };

    const currentSlide = heroSlides[slideIndex];

    return (
        <section className="hero hero-fullbleed" aria-label="Portada Week">
            <picture className="hero-picture">
                <source media="(min-width: 760px)" srcSet={fondoDesktop} />
                <img
                    src={fondoMobile}
                    alt="Week Health & Training — Sala de fuerza en Olavarría"
                    className="hero-bg-media"
                />
            </picture>
            <div className="hero-bg-overlay" aria-hidden="true" />

            <div className="hero-fullbleed-inner">
                <div className="hero-frame-overlay">
                    <div className="hero-stats-row">
                        <div className="hero-stat">
                            <strong>2.250+</strong>
                            <span>Comunidad en Olavarría</span>
                        </div>
                        <div className="hero-stat">
                            <strong>75 hs</strong>
                            <span>Semanales de apertura</span>
                        </div>
                        <div className="hero-stat">
                            <strong>+16</strong>
                            <span>Años · Fuerza y salud</span>
                        </div>
                    </div>

                    <div className="hero-bottom-bar">
                        <div className="hero-action-cluster">
                            <a href="#tienda" className="hero-pill-cta">
                                <span>Ver tienda &amp; pases</span>
                                <span className="hero-pill-arrow" aria-hidden="true">
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="square"
                                    >
                                        <line x1="7" y1="17" x2="17" y2="7" />
                                        <polyline points="7 7 17 7 17 17" />
                                    </svg>
                                </span>
                            </a>
                            <p className="hero-overlay-copy">
                                Lamadrid 3165 · Lun a vie 7–22, sáb y feriados 9–14. Encargá
                                suplementos, merch o tu cuota por WhatsApp.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="hero-preview-card"
                            id="heroSlideBtn"
                            aria-label="Cambiar vista previa"
                            onClick={handleNextSlide}
                        >
                            {/* Acá aplicamos la imagen de fondo + un degradado oscuro para que el texto se lea bien */}
                            <div
                                className="hero-preview-thumb"
                                id="heroSlideLabel"
                                style={{
                                    backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${currentSlide.img})`,
                                }}
                            >
                                {currentSlide.label}
                            </div>
                            <div className="hero-preview-meta">
                                <span className="preview-counter" id="heroSlideCounter">
                                    {currentSlide.counter}
                                </span>
                                <span className="preview-line" aria-hidden="true" />
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;