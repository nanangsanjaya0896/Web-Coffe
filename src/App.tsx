import Atelier from './components/Atelier';
import CartDrawer from './components/CartDrawer';
import Collection from './components/Collection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Journal from './components/Journal';
import Membership from './components/Membership';
import Story from './components/Story';
import Toast from './components/Toast';
import ValueStrip from './components/ValueStrip';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-cream-50">
        <Header />
        <main>
          <Hero />
          <ValueStrip />
          <Collection />
          <Story />
          <Atelier />
          <Journal />
          <Membership />
        </main>
        <Footer />
        <CartDrawer />
        <FloatingWhatsApp />
        <Toast />
      </div>
    </CartProvider>
  );
}
