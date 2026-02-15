import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Info, Beaker, Filter, Droplet, Settings, Package, ChevronLeft, Search } from 'lucide-react';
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

export default function CatalogPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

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
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <Button
            variant="outline"
            className="gap-2 mb-6 border-slate-300 hover:border-aqua-primary hover:text-aqua-primary transition-colors"
            onClick={() => navigate('/')}
          >
            <ChevronLeft className="w-4 h-4" />
            Назад
          </Button>

          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
            Каталог продукции
          </h1>
          <p className="text-base text-slate-600 mb-8">
            Профессиональное оборудование и химия от ведущих производителей
          </p>

          {/* Search Bar - Professional */}
          <div className="relative max-w-2xl mb-8">
            <div className="relative bg-white rounded-lg shadow-sm border border-slate-200 focus-within:border-aqua-primary focus-within:ring-1 focus-within:ring-aqua-primary transition-all">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Поиск по названию, артикулу, бренду..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-3 rounded-lg focus:outline-none text-slate-900 placeholder:text-slate-400 bg-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-aqua-primary text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-aqua-primary hover:text-aqua-primary'
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.name}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.slug}`)}
              className="group bg-white border border-slate-200 rounded-lg hover:border-aqua-primary hover:shadow-lg transition-all cursor-pointer overflow-hidden"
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
              <div className="p-4">
                {/* Brand & Article */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-aqua-primary bg-aqua-pale px-2 py-1 rounded">
                    {product.brand}
                  </span>
                  <span className="text-xs text-slate-500">
                    {product.article}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-slate-900 mb-2 line-clamp-2 leading-snug">
                  {product.name}
                </h3>

                <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                  {product.specs}
                </p>

                {/* Price */}
                <div className="mb-3">
                  <div className="text-xl font-bold text-slate-900">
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
                    className="flex-1 text-xs border-slate-300 text-slate-700 hover:border-aqua-primary hover:text-aqua-primary"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Подробнее
                  </Button>

                  <Button
                    size="sm"
                    onClick={(e) => handleWhatsAppOrder(e, product)}
                    className="flex-1 text-xs bg-aqua-primary text-white hover:bg-aqua-deep"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Заказать
                  </Button>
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
