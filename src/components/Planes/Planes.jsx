import { useCart } from "../../context/CartContext";
import "./Planes.css";

const PASE_LIBRE = {
    id: "plan-libre",
    name: "Pase Libre",
    price: 62000,
    cashPrice: "$60.000 abonando en efectivo",
    paymentNote: "Se abona del 1 al 10 de cada mes",
    description:
        "Accedé a week de lunes a sábados con tu pase libre. No contamos con otros planes por menor cantidad de días.",
    features: [
        "Acceso libre de lunes a sábados",
        "Planificación de rutina de acuerdo a tus objetivos",
        "Control y seguimiento de tu evolución",
        "Uso completo de todos los espacios y equipamiento",
    ],
};

export default function Planes({ onAddToCart }) {
    const { addToCart } = useCart();

    const handleAddPlan = () => {
        if (onAddToCart) {
            onAddToCart(PASE_LIBRE.id);
            return;
        }
        addToCart(PASE_LIBRE.id);
    };

    return (
        <section className="plans-section" id="planes">
            <div className="container">
                <div className="section-header-row">
                    <div>
                        <span className="section-index">02 / MEMBRESÍAS</span>
                        <h2>Entrená en week.</h2>
                    </div>
                    <p className="section-side-note">
                        Agregá tu cuota al pedido y coordiná el pago o el alta directa por WhatsApp.
                    </p>
                </div>

                <div className="plans-grid">
                    <article className="plan-card plan-featured plan-single">
                        <div className="plan-top">
                            <span className="plan-tag tag-accent">Único plan</span>
                            <h3>{PASE_LIBRE.name}</h3>
                            <p className="plan-desc">{PASE_LIBRE.description}</p>

                            <ul className="plan-features">
                                {PASE_LIBRE.features.map((feature) => (
                                    <li key={feature}>
                                        <i className="bi bi-check2" aria-hidden="true"></i>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="plan-bottom">
                            <div className="plan-price">
                                $62.000 <span>/ mes</span>
                            </div>
                            <p className="plan-cash">{PASE_LIBRE.cashPrice}</p>
                            <p className="plan-note">{PASE_LIBRE.paymentNote}</p>

                            <button
                                type="button"
                                className="btn btn-primary btn-full add-to-cart-btn"
                                onClick={handleAddPlan}
                            >
                                Sumar al pedido
                            </button>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}