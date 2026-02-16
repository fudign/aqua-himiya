import Hero from '../sections/Hero';
import Benefits from '../sections/Benefits';
import Catalog from '../sections/Catalog';
import About from '../sections/About';
import Services from '../sections/Services';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Catalog />
      <About />
      {/* Hide Services on mobile */}
      <div className="hidden md:block">
        <Services />
      </div>
    </main>
  );
}
