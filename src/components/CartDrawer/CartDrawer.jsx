import React, { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { formatARS } from "../../data/catalog";
import "./CartDrawer.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function CartDrawer() {
    const {
        cart,
        subtotal,
        isOpen,
        toast,
        closeCart,
        changeQty,
        removeItem,
        checkoutWhatsApp,
    } = useCart();

    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeCart();
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, closeCart]);

    const handleMercadoPago = async () => {
        if (cart.length === 0 || isProcessing) return;

        setIsProcessing(true);
        try {
            const response = await fetch(`${API_URL}/create-order`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: cart,
                    // Podés sumar name/email acá cuando agregues inputs al drawer
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Error al crear la orden");
            }

            // En pruebas usá sandbox_init_point; en producción init_point
            const checkoutUrl = data.sandbox_init_point || data.init_point;
            if (checkoutUrl) {
                window.location.href = checkoutUrl;
            }
        } catch (error) {
            console.error("Error Mercado Pago:", error);
            alert("No se pudo iniciar el pago con Mercado Pago. Probá por WhatsApp.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <>
            <div
                className="drawer-overlay"
                id="drawerOverlay"
                hidden={!isOpen}
                onClick={closeCart}
            />

            <aside
                className={`cart-drawer ${isOpen ? "open" : ""}`}
                id="cartDrawer"
                aria-hidden={!isOpen}
                aria-label="Carrito de compras"
            >
                <div className="drawer-header">
                    <h3>Tu pedido</h3>
                    <button
                        type="button"
                        className="icon-close"
                        id="closeCartBtn"
                        onClick={closeCart}
                        aria-label="Cerrar carrito"
                    >
                        ✕
                    </button>
                </div>

                <div className="drawer-body" id="cartItemsContainer">
                    {cart.length === 0 ? (
                        <p className="empty-cart-msg">
                            Tu pedido está vacío.
                            <br />
                            Sumá suplementos, merch o tu cuota mensual.
                        </p>
                    ) : (
                        cart.map((item) => (
                            <div className="cart-item" key={item.id}>
                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <span className="cart-item-price">
                                        {formatARS(item.price)} c/u
                                    </span>
                                    <br />
                                    <button
                                        type="button"
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Quitar
                                    </button>
                                </div>

                                <div className="cart-item-controls">
                                    <div className="cart-item-qty-group">
                                        <button
                                            type="button"
                                            className="qty-btn"
                                            onClick={() => changeQty(item.id, -1)}
                                            aria-label="Restar uno"
                                        >
                                            -
                                        </button>
                                        <span className="cart-item-qty">{item.qty}</span>
                                        <button
                                            type="button"
                                            className="qty-btn"
                                            onClick={() => changeQty(item.id, 1)}
                                            aria-label="Sumar uno"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="drawer-footer">
                    <div className="subtotal-row">
                        <span>Subtotal</span>
                        <strong id="cartSubtotal">{formatARS(subtotal)}</strong>
                    </div>
                    <p className="checkout-note">
                        Coordinás pago y retiro en Lamadrid 3165 por WhatsApp o abonás online.
                    </p>

                    <div className="checkout-actions">
                        {/*
                            <button
                                type="button"
                                className="btn btn-mp btn-full"
                                id="checkoutMPBtn"
                                disabled={cart.length === 0 || isProcessing}
                                onClick={handleMercadoPago}
                            >
                                {isProcessing ? "Redirigiendo..." : "Pagar con Mercado Pago"}
                            </button>
                        */}
                        <button
                            type="button"
                            className="btn btn-primary btn-full"
                            id="checkoutWhatsAppBtn"
                            disabled={cart.length === 0}
                            onClick={checkoutWhatsApp}
                        >
                            Enviar pedido por WhatsApp
                        </button>
                    </div>
                </div>
            </aside>

            <div
                className={`toast ${toast.visible ? "show" : ""}`}
                id="toast"
                role="status"
                aria-live="polite"
            >
                {toast.message}
            </div>
        </>
    );
}