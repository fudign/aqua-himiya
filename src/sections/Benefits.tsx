import { useEffect, useRef, useState, memo } from 'react';
import { Award, Droplets, HeadphonesIcon, ShieldCheck, Package } from 'lucide-react';

const benefits = [
  {
    icon: Award,
    title: 'Официальные поставщики',
    description:
      'Прямые контракты с ведущими мировыми производителями оборудования и химии для бассейнов',
  },
  {
    icon: ShieldCheck,
    title: 'Сертифицированная продукция',
    description:
      'Вся продукция имеет необходимые сертификаты соответствия и декларации безопасности',
  },
  {
    icon: Droplets,
    title: 'Доставка по всей стране',
    description:
      'Предоставляем услуги по уходу за вашим бассейном',
  },
  {
    icon: HeadphonesIcon,
    title: 'Техническая поддержка',
    description:
      'Круглосуточная консультация по подбору, установке и эксплуатации оборудования',
  },
];

// Mobile simple benefits
const mobileBenefits = [
  {
    icon: ShieldCheck,
    title: 'Гарантия',
    description: 'Возврат в случае брака',
  },
  {
    icon: Droplets,
    title: 'Доставка',
    description: 'По городу Бишкек и регионам',
  },
  {
    icon: HeadphonesIcon,
    title: 'Поддержка',
    description: 'Мы ответим на все Ваши вопросы',
  },
  {
    icon: Award,
    title: 'Выгода',
    description: 'Оптимальное соотношение цены и качества',
  },
  {
    icon: Package,
    title: 'Ассортимент',
    description: 'Широкий ассортимент товаров',
  },
];

const BenefitCard = memo(({ benefit, index, isVisible }: { benefit: typeof benefits[0], index: number, isVisible: boolean }) => (
  <div
    className={`group relative overflow-hidden p-5 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2rem] backdrop-blur-3xl border-2 border-white/40 shadow-2xl hover:shadow-glow transition-all duration-300 hover:-translate-y-2 sm:hover:-translate-y-3 hover:scale-[1.02] active:scale-[0.98] cursor-pointer will-change-transform ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    }`}
    style={{
      transitionDelay: `${index * 80 + 150}ms`,
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',
      backdropFilter: 'blur(40px) saturate(180%)',
      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 2px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.2)',
      transform: 'translateZ(0)',
      transformStyle: 'preserve-3d',
    }}
  >
    {/* Liquid Glass shine effect - simplified for performance */}
    <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300" />

    {/* Icon */}
    <div className="relative mb-4 sm:mb-6 z-10">
      <div
        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl backdrop-blur-xl bg-white/30 border-2 border-white/50 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
        style={{
          boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)',
        }}
      >
        <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white drop-shadow-lg" />
      </div>
      {/* Floating decoration */}
      <div
        className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-white/40 backdrop-blur-md animate-float-slow border-2 border-white/60"
        style={{
          boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.2), inset 0 1px 1px 0 rgba(255, 255, 255, 0.4)',
        }}
      />
    </div>

    {/* Content */}
    <h3 className="relative z-10 text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-white transition-colors drop-shadow-lg">
      {benefit.title}
    </h3>
    <p className="relative z-10 text-sm sm:text-base text-white/90 leading-relaxed drop-shadow-md">
      {benefit.description}
    </p>

    {/* Hover gradient overlay */}
    <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-aqua-light/20 to-aqua-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
  </div>
));

BenefitCard.displayName = 'BenefitCard';

// Simple mobile benefit card - horizontal rectangle layout
const MobileBenefitCard = memo(({ benefit, index, isVisible }: { benefit: typeof mobileBenefits[0], index: number, isVisible: boolean }) => (
  <div
    className={`group relative overflow-hidden p-4 rounded-2xl backdrop-blur-xl border border-white/30 shadow-lg transition-all duration-300 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}
    style={{
      transitionDelay: `${index * 60}ms`,
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.05))',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
    }}
  >
    {/* Horizontal layout - icon left, text right */}
    <div className="flex items-center gap-4">
      <div
        className="w-12 h-12 flex-shrink-0 rounded-xl backdrop-blur-xl bg-white/25 border border-white/40 flex items-center justify-center"
        style={{
          boxShadow: '0 4px 12px 0 rgba(0, 0, 0, 0.2)',
        }}
      >
        <benefit.icon className="w-6 h-6 text-white drop-shadow-lg" />
      </div>

      {/* Title and description */}
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-bold text-white drop-shadow-lg">
          {benefit.title}
        </h3>
        <p className="text-xs text-white/80 drop-shadow-md leading-snug">
          {benefit.description}
        </p>
      </div>
    </div>
  </div>
));

MobileBenefitCard.displayName = 'MobileBenefitCard';

function Benefits() {
  const [isVisible, setIsVisible] = useState(false);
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
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="benefits"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-28"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Liquid Glass container for header with 3D effect */}
        <div
          className="relative overflow-hidden backdrop-blur-3xl rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 md:p-10 mb-8 sm:mb-10 border-2 border-white/40 shadow-2xl"
          style={{
            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',
            backdropFilter: 'blur(40px) saturate(180%)',
            WebkitBackdropFilter: 'blur(40px) saturate(180%)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 2px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.2)',
            transform: 'translateZ(0)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Liquid Glass shine effect */}
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-white/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-aqua-light/30 to-transparent rounded-full blur-3xl" />

          {/* Section Header */}
          <div
            className={`relative z-10 text-center transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full backdrop-blur-xl bg-white/20 text-white text-xs sm:text-sm font-bold mb-4 sm:mb-6 border border-white/40 shadow-xl">
              Наши преимущества
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-2 sm:px-0 drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              Почему выбирают <span className="text-white drop-shadow-2xl">Аква Химия</span>
            </h2>
            <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto font-medium drop-shadow-lg px-4 sm:px-0">
              Мы предлагаем полный комплекс услуг — от поставки оборудования до
              сервисного обслуживания
            </p>
          </div>
        </div>

        {/* Desktop Benefits Grid - Full version with descriptions */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} isVisible={isVisible} />
          ))}
        </div>

        {/* Mobile Benefits List - Horizontal rectangles stacked vertically */}
        <div className="flex md:hidden flex-col gap-3">
          {mobileBenefits.map((benefit, index) => (
            <MobileBenefitCard key={index} benefit={benefit} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Benefits);
