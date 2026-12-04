import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import TeamSection from './components/TeamSection';
import OrderSteps from './components/OrderSteps';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductCatalog />
        <TeamSection />
        <OrderSteps />
      </main>
      <Footer />
    </div>
  );
}
