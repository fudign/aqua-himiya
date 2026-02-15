import { useEffect, useRef, useState, useMemo, useCallback, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Info, Beaker, Filter, Droplet, Settings, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';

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
  const sectionRef = useRef<HTMLElement>(null);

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
      className="relative py-20 lg:py-28"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simplified header container for better scroll performance */}
        <div
          className="relative overflow-hidden rounded-[3rem] p-10 mb-10 border-2 border-white/30 shadow-xl"
          style={{
            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.1))',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
          }}
        >

          {/* Section Header */}
          <div
            className={`relative z-10 text-center mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block px-5 py-2 rounded-full bg-white/25 text-white text-sm font-bold mb-6 border border-white/40 shadow-lg">
              Каталог продукции
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              Продукция <span className="text-white drop-shadow-2xl">для вашего бассейна</span>
            </h2>
            <p className="text-lg text-white/95 max-w-2xl mx-auto font-medium drop-shadow-lg">
              Широкий ассортимент химии и оборудования от ведущих мировых брендов
            </p>
          </div>

          {/* Category Filters */}
          <div
            className={`relative z-10 flex flex-wrap justify-center gap-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all duration-300 group ${
                  activeCategory === category.id
                    ? 'bg-white/35 text-white shadow-xl scale-105 border border-white/50'
                    : 'bg-white/20 text-white/90 hover:bg-white/30 hover:text-white hover:scale-105 border border-white/30 shadow-md'
                }`}
              >
                <category.icon className={`w-4 h-4 transition-transform duration-300 ${
                  activeCategory === category.id ? 'rotate-12 scale-110' : 'group-hover:rotate-12 group-hover:scale-110'
                }`} />
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.slug}`)}
              className={`group bg-white border-2 border-white/40 rounded-2xl hover:border-white hover:shadow-xl transition-all cursor-pointer overflow-hidden ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${Math.min(index * 50, 400)}ms`,
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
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
              <div className="p-4">
                {/* Brand & Article */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-white bg-white/20 backdrop-blur-sm px-2 py-1 rounded border border-white/30">
                    {product.brand}
                  </span>
                  <span className="text-xs text-white/80">
                    {product.article}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white mb-2 line-clamp-2 leading-snug drop-shadow-lg">
                  {product.name}
                </h3>

                <p className="text-sm text-white/90 mb-3 line-clamp-2 drop-shadow-md">
                  {product.specs}
                </p>

                {/* Price */}
                <div className="mb-3">
                  <div className="text-xl font-bold text-white drop-shadow-lg">
                    {product.price.toLocaleString('ru-RU')} сом
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/product/${product.slug}`);
                    }}
                    className="flex-1 text-xs bg-white/20 text-white border-white/40 hover:bg-white/30 backdrop-blur-sm"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Подробнее
                  </Button>

                  <Button
                    size="sm"
                    onClick={(e) => handleWhatsAppOrder(e, product)}
                    className="flex-1 text-xs bg-white/30 text-white border border-white/40 hover:bg-white/40 backdrop-blur-sm"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Заказать
                  </Button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className={`text-center mt-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <style>{`
            @keyframes subtle-glow {
              0%, 100% {
                box-shadow:
                  0 2px 8px rgba(0, 0, 0, 0.08),
                  0 4px 16px rgba(0, 136, 204, 0.12),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1);
              }
              50% {
                box-shadow:
                  0 4px 12px rgba(0, 0, 0, 0.1),
                  0 8px 24px rgba(0, 136, 204, 0.18),
                  inset 0 1px 0 rgba(255, 255, 255, 0.15);
              }
            }

            .premium-catalog-button {
              position: relative;
              overflow: hidden;
              background: linear-gradient(135deg, #0088CC 0%, #00BCD4 100%);
              border: 1px solid rgba(255, 255, 255, 0.2);
              animation: subtle-glow 4s ease-in-out infinite;
              transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .premium-catalog-button::before {
              content: '';
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(
                90deg,
                transparent,
                rgba(255, 255, 255, 0.15),
                transparent
              );
              transition: left 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .premium-catalog-button:hover::before {
              left: 100%;
            }

            .premium-catalog-button:hover {
              transform: translateY(-2px);
              box-shadow:
                0 8px 20px rgba(0, 0, 0, 0.12),
                0 12px 32px rgba(0, 136, 204, 0.25),
                inset 0 1px 0 rgba(255, 255, 255, 0.2);
              border-color: rgba(255, 255, 255, 0.3);
            }

            .premium-catalog-button:active {
              transform: translateY(0);
              box-shadow:
                0 2px 8px rgba(0, 0, 0, 0.08),
                0 4px 16px rgba(0, 136, 204, 0.15);
            }

            .button-text {
              font-weight: 600;
              letter-spacing: 0.02em;
              text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
            }

            .button-arrow {
              transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .premium-catalog-button:hover .button-arrow {
              transform: translateX(4px);
            }
          `}</style>

          <button
            onClick={() => navigate('/catalog')}
            className="premium-catalog-button group relative px-12 py-5 text-lg text-white rounded-xl flex items-center gap-3 mx-auto"
          >
            <span className="button-text relative z-10">Смотреть весь каталог</span>
            <ArrowRight className="button-arrow w-5 h-5 relative z-10" />
          </button>
        </div>
      </div>

      {/* Gradient Transition Overlay at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-white/60 to-white pointer-events-none z-20" />
    </section>
  );
}
