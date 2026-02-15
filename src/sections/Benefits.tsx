import { useEffect, useRef, useState, memo } from 'react';
import { Award, Truck, HeadphonesIcon, ShieldCheck } from 'lucide-react';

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
    icon: Truck,
    title: 'Доставка по всей стране',
    description:
      'Быстрая доставка в любой регион. Собственный автопарк и партнерские логистические службы',
  },
  {
    icon: HeadphonesIcon,
    title: 'Техническая поддержка',
    description:
      'Круглосуточная консультация по подбору, установке и эксплуатации оборудования',
  },
];

const BenefitCard = memo(({ benefit, index, isVisible }: { benefit: typeof benefits[0], index: number, isVisible: boolean }) => (
  <div
    className={`group relative overflow-hidden p-8 rounded-[2rem] backdrop-blur-3xl border-2 border-white/40 shadow-2xl hover:shadow-glow transition-all duration-300 hover:-translate-y-3 hover:scale-[1.02] active:scale-[0.98] cursor-pointer will-change-transform ${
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
    <div className="relative mb-6 z-10">
      <div
        className="w-16 h-16 rounded-2xl backdrop-blur-xl bg-white/30 border-2 border-white/50 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
        style={{
          boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)',
        }}
      >
        <benefit.icon className="w-8 h-8 text-white drop-shadow-lg" />
      </div>
      {/* Floating decoration */}
      <div
        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white/40 backdrop-blur-md animate-float-slow border-2 border-white/60"
        style={{
          boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.2), inset 0 1px 1px 0 rgba(255, 255, 255, 0.4)',
        }}
      />
    </div>

    {/* Content */}
    <h3 className="relative z-10 text-xl font-bold text-white mb-3 group-hover:text-white transition-colors drop-shadow-lg">
      {benefit.title}
    </h3>
    <p className="relative z-10 text-white/90 leading-relaxed drop-shadow-md">
      {benefit.description}
    </p>

    {/* Hover gradient overlay */}
    <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-aqua-light/20 to-aqua-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
  </div>
));

BenefitCard.displayName = 'BenefitCard';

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
      className="relative py-20 lg:py-28"
      style={{ zIndex: 10 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Liquid Glass container for header with 3D effect */}
        <div
          className="relative overflow-hidden backdrop-blur-3xl rounded-[3rem] p-10 mb-10 border-2 border-white/40 shadow-2xl"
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
            <span className="inline-block px-5 py-2 rounded-full backdrop-blur-xl bg-white/20 text-white text-sm font-bold mb-6 border border-white/40 shadow-xl">
              Наши преимущества
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              Почему выбирают <span className="text-white drop-shadow-2xl">Аква Химия</span>
            </h2>
            <p className="text-lg text-white/95 max-w-2xl mx-auto font-medium drop-shadow-lg">
              Мы предлагаем полный комплекс услуг — от поставки оборудования до
              сервисного обслуживания
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Benefits);
