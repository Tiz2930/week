import "bootstrap-icons/font/bootstrap-icons.css";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar/Navbar";
import CartDrawer from "./components/CartDrawer/CartDrawer";
import Hero from "./components/Hero/Hero";
import Enfoque from "./components/Enfoque/Enfoque";
import Planes from "./components/Planes/Planes";
import Tienda from "./components/Tienda/Tienda";
import Ubicacion from "./components/Ubicacion/Ubicacion";
import Footer from "./components/Footer/Footer";
import WhatsappFloat from "./components/WhatsappFloat/WhatsappFloat";

function AppContent() {
  const { totalQty, isOpen, openCart } = useCart();

  return (
    <>
      <Navbar
        cartCount={totalQty}
        isCartOpen={isOpen}
        onOpenCart={openCart}
      />

      <main>
        <Hero />
        <Enfoque />
        <Planes />
        <Tienda />
        <Ubicacion />
      </main>

      <Footer />

      <WhatsappFloat />
      <CartDrawer />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;