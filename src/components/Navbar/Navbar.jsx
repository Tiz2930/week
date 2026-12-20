import React, { useState, useEffect } from "react";
import "./Navbar.css";

const WHATSAPP_URL =
    "https://wa.me/542284239409?text=Hola%20Week!%20Quiero%20consultar%20por%20el%20gimnasio.";

const navbarLinks = [
    { id: 1, title: "El espacio", link: "#espacio" },
    { id: 2, title: "Cuotas", link: "#planes" },
    { id: 3, title: "Tienda", link: "#tienda" },
    { id: 4, title: "Ubicación", link: "#ubicacion" },
];

const Navbar = ({ cartCount = 0, isCartOpen = false, onOpenCart }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const shouldLock = isOpen || isCartOpen;
        document.body.classList.toggle("no-scroll", shouldLock);
        return () => {
            if (!isCartOpen) {
                document.body.classList.remove("no-scroll");
            }
        };
    }, [isOpen, isCartOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    const handleOpenCart = () => {
        closeMenu();
        onOpenCart?.();
    };

    return (
        <>
            <header
                className={`site-header ${isScrolled ? "scrolled" : ""} ${isOpen ? "menu-open" : ""}`}
                id="top"
            >
                <div className="container header-inner">
                    <a href="#top" className="brand-logo" aria-label="Inicio Week" onClick={closeMenu}>
                        <span className="logo-wordmark">week</span>
                        <span className="logo-sub">
                            health &amp;
                            <br />
                            training
                        </span>
                    </a>

                    <nav className="main-nav" aria-label="Navegación principal">
                        {navbarLinks.map((item) => (
                            <a key={item.id} href={item.link}>
                                {item.title}
                            </a>
                        ))}
                    </nav>

                    <div className="header-actions">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="header-wa-pill"
                        >
                            WhatsApp
                        </a>

                        <button
                            type="button"
                            className="cart-trigger"
                            id="openCartBtn"
                            aria-label="Abrir carrito de compras"
                            aria-controls="cartDrawer"
                            aria-expanded={isCartOpen}
                            onClick={handleOpenCart}
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="square"
                            >
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                            <span className="cart-count" id="cartCount">
                                {cartCount}
                            </span>
                        </button>

                        <button
                            type="button"
                            className="menu-toggle"
                            id="menuToggle"
                            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isOpen}
                            aria-controls="mobileMenu"
                            onClick={toggleMenu}
                        >
                            <i className={isOpen ? "bi bi-x-lg" : "bi bi-list"} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            <div
                id="mobileMenu"
                className={`mobile-menu ${isOpen ? "open" : ""}`}
                aria-hidden={!isOpen}
            >
                <nav className="mobile-nav" aria-label="Navegación móvil">
                    {navbarLinks.map((item) => (
                        <a
                            key={item.id}
                            href={item.link}
                            className="mobile-link"
                            onClick={closeMenu}
                        >
                            {item.title}
                        </a>
                    ))}
                </nav>

                <div className="mobile-menu-footer">
                    <p>Lamadrid 3165, Olavarría</p>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-full"
                        onClick={closeMenu}
                    >
                        Escribir por WhatsApp
                    </a>
                </div>
            </div>
        </>
    );
};

export default Navbar;