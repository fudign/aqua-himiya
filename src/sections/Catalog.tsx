import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Info, Beaker, Filter, Droplet, Settings, Package, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products as initialProducts } from '@/data/products';
import type { Product } from '@/data/products';
import useEmblaCarousel from 'embla-carousel-react';

const categories = [
  { id: 'all', name: 'Все товары', icon: Package },
  { id: 'chemistry', name: 'Химия', icon: Beaker },
  { id: 'filtration', name: 'Фильтрация', icon: Filter },
  { id: 'pumps', name: 'Насосы', icon: Droplet },
  { id: 'dosage', name: 'Дозирование', icon: Settings },
  { id: 'accessories', name: 'Аксессуары', icon: Package },
];

export default function Catalog() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [products] = useState<Product[]>(() => {
    // Инициализируем товары сразу при создании компонента
    const savedProducts = localStorage.getItem('adminProducts');
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });
  const sectionRef = useRef<HTMLElement>(null);

  // Embla Carousel setup
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 640px)': { slidesToScroll: 1 },
      '(min-width: 1024px)': { slidesToScroll: 1 },
    }
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.05,
        rootMargin: '100px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Загружаем номер WhatsApp из настроек
    const settings = localStorage.getItem('siteSettings');
    if (settings) {
      const parsedSettings = JSON.parse(settings);
      setWhatsappNumber(parsedSettings.whatsappNumber || '');
    }
  }, []);

  const handleWhatsAppOrder = (e: React.MouseEvent, product: typeof products[0]) => {
    e.stopPropagation();
    if (!whatsappNumber) {
      alert('Номер WhatsApp не настроен. Обратитесь к администратору.');
      return;
    }
    const cleanNumber = whatsappNumber.replace(/\D/g, '');
    const message = `Здравствуйте! Интересует:\n\n${product.name}\nАртикул: ${product.article}\nЦена: ${product.price.toLocaleString('ru-RU')} сом`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${cleanNumber}?text=${encodedMessage}`, '_blank');
  };

  const filteredProducts = useMemo(
    () => {
      const filtered = activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory);
      // Показываем только первые 8 товаров на главной странице
      return filtered.slice(0, 8);
    },
    [activeCategory]
  );

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-28"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simplified header container for better scroll performance */}
        <div
          className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10 border-2 border-white/30 shadow-xl"
          style={{
            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.1))',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
          }}
        >

          {/* Section Header */}
          <div
            className={`relative z-10 text-center mb-6 sm:mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/25 text-white text-xs sm:text-sm font-bold mb-4 sm:mb-6 border border-white/40 shadow-lg">
              Каталог продукции
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-2 sm:px-0 drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <span className="block mb-2">Кристально чистая вода -</span>
              <span className="text-white drop-shadow-2xl bg-gradient-to-r from-aqua-light to-aqua-bright bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>это просто!</span>
            </h2>
            <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto font-medium drop-shadow-lg px-4 sm:px-0 mb-6">
              Все необходимое для ухода за вашим бассейном в одном месте
            </p>

            {/* CTA Button */}
            <button
              onClick={() => navigate('/catalog')}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white text-aqua-primary font-bold text-sm sm:text-base rounded-xl hover:bg-aqua-pale hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              <span>Смотреть весь каталог</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Category Filters */}
          <div
            className={`relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 group min-h-[40px] ${
                  activeCategory === category.id
                    ? 'bg-white/35 text-white shadow-xl scale-105 border border-white/50'
                    : 'bg-white/20 text-white/90 hover:bg-white/30 hover:text-white hover:scale-105 border border-white/30 shadow-md'
                }`}
              >
                <category.icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${
                  activeCategory === category.id ? 'rotate-12 scale-110' : 'group-hover:rotate-12 group-hover:scale-110'
                }`} />
                <span className="whitespace-nowrap">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Carousel */}
        <div className="relative" style={{ zIndex: 30, position: 'relative' }}>
          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 -translate-x-4 sm:-translate-x-6"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-aqua-primary" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 translate-x-4 sm:translate-x-6"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-aqua-primary" />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4 sm:gap-5 md:gap-6">
              {filteredProducts.map((product, index) => {
                const isFirstFour = index < 4;

                return (
                <div
                  key={product.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] xl:flex-[0_0_calc(25%-18px)] min-w-0"
                >
                  <div
                    onClick={() => navigate(`/product/${product.slug}`)}
                    className={`group border-2 border-white/50 rounded-2xl hover:border-white hover:shadow-xl transition-all cursor-pointer overflow-hidden h-full ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{
                      transitionDelay: `${Math.min(index * 50, 400)}ms`,
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(15px)',
                      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
                    }}
                  >

              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                {product.inStock && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-medium px-2 py-1 rounded">
                    В наличии
                  </div>
                )}
              </div>

              {/* Product Content */}
              <div className="p-3 sm:p-4">
                {/* Brand & Article */}
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] sm:text-xs font-medium px-2 py-0.5 sm:py-1 rounded border ${isFirstFour ? 'text-white bg-white/20 border-white/40' : 'text-aqua-primary bg-aqua-pale border-aqua-primary/20'}`}>
                    {product.brand}
                  </span>
                  <span className={`text-[10px] sm:text-xs ${isFirstFour ? 'text-white/80' : 'text-slate-600'}`}>
                    {product.article}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold mb-2 line-clamp-2 leading-snug text-slate-900">
                  {product.name}
                </h3>

                <p className="text-xs sm:text-sm mb-3 line-clamp-2 text-slate-600">
                  {product.specs}
                </p>

                {/* Price */}
                <div className="mb-3">
                  <div className="text-lg sm:text-xl font-bold text-slate-900">
                    {product.price.toLocaleString('ru-RU')} сом
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2" style={{ isolation: 'isolate', position: 'relative', zIndex: 30 }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/product/${product.slug}`);
                    }}
                    className="flex-1 text-xs font-bold min-h-[40px] gap-1.5 inline-flex items-center justify-center rounded-md transition-all"
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: '#0D9488',
                      border: '3px solid #0D9488',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.25)',
                      fontWeight: '700',
                      isolation: 'isolate',
                    }}
                  >
                    <Info className="w-4 h-4" style={{ strokeWidth: 3 }} />
                    <span>Подробнее</span>
                  </button>

                  <button
                    onClick={(e) => handleWhatsAppOrder(e, product)}
                    className="flex-1 text-xs font-extrabold min-h-[40px] gap-1.5 inline-flex items-center justify-center rounded-md transition-all"
                    style={{
                      backgroundColor: '#1E88E5',
                      color: '#FFFFFF',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.35)',
                      fontWeight: '800',
                      isolation: 'isolate',
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" style={{ strokeWidth: 3 }} />
                    Заказать
                  </button>
                </div>
              </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Gradient Transition Overlay at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-white/60 to-white pointer-events-none z-20" style={{ mixBlendMode: 'normal' }} />
    </section>
  );
}
