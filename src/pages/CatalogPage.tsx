import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Info, Beaker, Filter, Droplet, Settings, Package, ChevronLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products as initialProducts } from '@/data/products';
import type { Product } from '@/data/products';

const categories = [
  { id: 'all', name: 'Все товары', icon: Package },
  { id: 'chemistry', name: 'Химия', icon: Beaker },
  { id: 'filtration', name: 'Фильтрация', icon: Filter },
  { id: 'pumps', name: 'Насосы', icon: Droplet },
  { id: 'dosage', name: 'Дозирование', icon: Settings },
  { id: 'accessories', name: 'Аксессуары', icon: Package },
];

export default function CatalogPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [products] = useState<Product[]>(() => {
    // Инициализируем товары сразу при создании компонента
    const savedProducts = localStorage.getItem('adminProducts');
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  useEffect(() => {
    // Прокрутка наверх при открытии страницы каталога
    window.scrollTo(0, 0);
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
      let filtered = activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory);

      // Фильтрация по поисковому запросу
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter((p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.article.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query)
        );
      }

      return filtered;
    },
    [activeCategory, searchQuery]
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <Button
            variant="outline"
            className="gap-2 mb-4 sm:mb-6 border-slate-300 hover:border-aqua-primary hover:text-aqua-primary transition-colors min-h-[44px]"
            onClick={() => navigate('/')}
          >
            <ChevronLeft className="w-4 h-4" />
            Назад
          </Button>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
            Каталог продукции
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mb-6 sm:mb-8">
            Профессиональное оборудование и химия от ведущих производителей
          </p>

          {/* Search Bar - Professional */}
          <div className="relative max-w-2xl mb-6 sm:mb-8">
            <div className="relative bg-white rounded-lg shadow-sm border border-slate-200 focus-within:border-aqua-primary focus-within:ring-1 focus-within:ring-aqua-primary transition-all">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Поиск по названию, артикулу, бренду..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-2.5 sm:py-3 rounded-lg focus:outline-none text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-transparent min-h-[44px]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors min-h-[44px] px-2"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors min-h-[40px] ${
                activeCategory === category.id
                  ? 'bg-aqua-primary text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-aqua-primary hover:text-aqua-primary'
              }`}
            >
              <category.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="whitespace-nowrap">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Products Count */}
        <div className="mb-6">
          <p className="text-sm text-slate-600">
            Найдено товаров: <span className="font-semibold text-slate-900">{filteredProducts.length}</span>
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.slug}`)}
              className="group border-2 border-white/50 rounded-2xl hover:border-white hover:shadow-xl transition-all cursor-pointer overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(15px)',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
              }}
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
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
                  <span className="text-[10px] sm:text-xs font-medium text-aqua-primary bg-aqua-pale px-2 py-0.5 sm:py-1 rounded border border-aqua-primary/20">
                    {product.brand}
                  </span>
                  <span className="text-[10px] sm:text-xs text-slate-600">
                    {product.article}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-2 line-clamp-2 leading-snug">
                  {product.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mb-3 line-clamp-2">
                  {product.specs}
                </p>

                {/* Price */}
                <div className="mb-3">
                  <div className="text-lg sm:text-xl font-bold text-slate-900">
                    {product.price.toLocaleString('ru-RU')} сом
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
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
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" style={{ strokeWidth: 3 }} />
                    Заказать
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto bg-white rounded-lg p-10 border border-slate-200">
              <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Товары не найдены</h3>
              <p className="text-slate-600 mb-4">Попробуйте изменить поисковый запрос или выбрать другую категорию</p>
              {searchQuery && (
                <Button
                  onClick={() => setSearchQuery('')}
                  className="bg-aqua-primary text-white hover:bg-aqua-deep"
                >
                  Очистить поиск
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
