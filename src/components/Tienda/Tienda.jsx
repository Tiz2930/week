import { useMemo, useState } from "react";
import { PRODUCTS, formatARS } from "../../data/catalog";
import { useCart } from "../../context/CartContext";
import "./Tienda.css";

const CATEGORIES = [
    { id: "todos", label: "Todos" },
    { id: "suplementos", label: "Suplementos" },
    { id: "merch", label: "Merch" },
];

export default function ShopSection() {
    const [activeCategory, setActiveCategory] = useState("todos");
    const { addToCart } = useCart();

    const filteredProducts = useMemo(() => {
        if (activeCategory === "todos") return PRODUCTS;
        return PRODUCTS.filter((item) => item.category === activeCategory);
    }, [activeCategory]);

    return (
        <section className="shop-section" id="tienda">
            <div className="container">
                <div className="shop-header">
                    <div>
                        <span className="section-index">03 / TIENDA</span>
                        <h2>Suplementos &amp; merch</h2>
                    </div>

                    <div
                        className="filter-tabs"
                        role="tablist"
                        aria-label="Filtrar productos por categoría"
                    >
                        {CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    className={`filter-btn ${isActive ? "active" : ""}`}
                                    onClick={() => setActiveCategory(cat.id)}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="product-grid" id="productGrid">
                    {filteredProducts.map((item) => (
                        <article className="product-card" key={item.id}>
                            <div className="product-media">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="product-img"
                                        loading="lazy"
                                    />
                                ) : (
                                    <>
                                        <span className="product-media-label">
                                            {item.categoryLabel}
                                        </span>
                                        <span className="product-media-title">
                                            {item.mediaTitle}
                                        </span>
                                    </>
                                )}
                            </div>

                            <div className="product-body">
                                <div>
                                    <div className="product-meta">
                                        <span className="product-cat">
                                            {item.brand ? `${item.categoryLabel} · ${item.brand}` : item.categoryLabel}
                                        </span>
                                    </div>
                                    <h3 className="product-name">{item.name}</h3>
                                    <p className="product-desc">{item.description}</p>
                                </div>

                                <div className="product-footer">
                                    <span className="product-price">{formatARS(item.price)}</span>
                                    <button
                                        type="button"
                                        className="btn btn-outline btn-sm add-to-cart-btn"
                                        onClick={() => addToCart(item.id)}
                                    >
                                        Agregar
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}