import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Phone, Home, Package, Info, Wrench, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: 'Главная', href: '/', icon: Home },
  { name: 'Каталог', href: '/catalog', icon: Package },
  { name: 'О компании', href: '/#about', icon: Info },
  { name: 'Услуги', href: '/#services', icon: Wrench },
  { name: 'Контакты', href: '/#footer', icon: Mail },
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const pageMiddle = document.documentElement.scrollHeight / 2;
          const progress = Math.max(0, Math.min(1, scrollY / pageMiddle));

          setIsScrolled(scrollY > 50);
          setScrollProgress(progress);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href === '/') {
      navigate('/');
      setIsOpen(false);
      return;
    }

    if (href.startsWith('/#')) {
      const sectionId = href.substring(2);

      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      // For regular paths like /catalog
      navigate(href);
    }

    setIsOpen(false);
  };

  // Calculate color transition - starts at 70%, fully transitioned by 90%
  // On product and catalog pages, always use blue navbar
  const isProductPage = location.pathname.startsWith('/product/');
  const isCatalogPage = location.pathname === '/catalog';
  const colorTransition = (isProductPage || isCatalogPage)
    ? 1
    : (scrollProgress < 0.7 ? 0 : Math.min(1, (scrollProgress - 0.7) / 0.2));

  return (
    <header
      className={`fixed top-4 left-4 right-4 z-50 transition-all duration-500 ${
        isScrolled ? 'top-2' : 'top-4'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-2.5 rounded-[1.5rem] sm:rounded-[1.5rem] backdrop-blur-xl transition-all duration-500 ${
          isScrolled ? 'shadow-2xl' : 'shadow-xl'
        }`}
        style={{
          background: `linear-gradient(145deg,
            rgba(${255 - 255 * colorTransition}, ${255 - (255 - 153) * colorTransition}, ${255 - (255 - 204) * colorTransition}, ${0.15 + 0.85 * colorTransition}),
            rgba(${255 - 255 * colorTransition}, ${255 - (255 - 90) * colorTransition}, ${255 - (255 - 156) * colorTransition}, ${0.05 + 0.95 * colorTransition}))`,
          backdropFilter: 'blur(20px) saturate(150%)',
          WebkitBackdropFilter: 'blur(20px) saturate(150%)',
          boxShadow: `0 ${4 + 4 * colorTransition}px ${24 + 8 * colorTransition}px 0 rgba(0, 0, 0, ${0.3 + 0.1 * colorTransition}), inset 0 1px 2px 0 rgba(255, 255, 255, ${0.4 - 0.3 * colorTransition}), inset 0 -1px 2px 0 rgba(0, 0, 0, ${0.15 + 0.15 * colorTransition})`,
          transform: 'translateZ(0)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo - centered on mobile, left on desktop */}
          <button
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 group transition-all duration-300 hover:scale-110 active:scale-95 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
          >
            <img
              src="/logo.png"
              alt="AQUA ХИМИЯ"
              className="h-12 sm:h-12 md:h-12 lg:h-11 drop-shadow-2xl animate-fade-in-up"
              style={{
                transition: 'filter 0.5s ease-out, transform 0.2s ease-out',
                filter: colorTransition > 0.5
                  ? `brightness(0) invert(1) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3))`
                  : 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3))',
              }}
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link, index) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="relative px-3 py-1.5 text-sm font-semibold text-white/90 hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-white transform origin-left transition-all duration-300 ease-out scale-x-0 group-hover:scale-x-100 group-hover:h-1 shadow-lg" />
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button
              onClick={() => handleNavClick('/#footer')}
              className="gap-2 backdrop-blur-xl bg-white/30 text-white border-2 border-white/50 hover:bg-white/40 hover:scale-105 hover:-translate-y-0.5 active:scale-95 active:translate-y-0 transition-all duration-200 shadow-lg font-semibold group px-3 py-1.5 text-sm"
              style={{
                boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)',
              }}
            >
              <Phone className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform duration-200" />
              Заказать звонок
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="relative z-10 backdrop-blur-xl bg-white/30 text-white border-2 border-white/50 hover:bg-white/40 shadow-lg min-h-[44px] min-w-[44px]"
                style={{
                  boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)',
                }}
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[90vw] max-w-md bg-gradient-to-br from-slate-50 to-white border-l-2 border-aqua-primary/20">
              <div className="flex flex-col h-full pt-6">
                {/* Logo with modern styling */}
                <div className="flex items-center justify-center mb-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-aqua-primary/10 blur-xl rounded-full"></div>
                    <img
                      src="/logo.png"
                      alt="AQUA ХИМИЯ"
                      className="h-20 relative z-10"
                    />
                  </div>
                </div>

                {/* Navigation with icons */}
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.href ||
                      (link.href.startsWith('/#') && location.pathname === '/' && location.hash === link.href.substring(1));

                    return (
                      <button
                        key={link.name}
                        onClick={() => handleNavClick(link.href)}
                        className={`group flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 text-left min-h-[56px] ${
                          isActive
                            ? 'bg-gradient-to-r from-aqua-primary to-aqua-bright text-white shadow-lg shadow-aqua-primary/30'
                            : 'bg-white hover:bg-gradient-to-r hover:from-aqua-pale hover:to-white text-slate-700 hover:text-aqua-primary border border-slate-200 hover:border-aqua-primary/30 hover:shadow-md'
                        }`}
                      >
                        <Icon className={`w-5 h-5 transition-transform duration-300 ${
                          isActive ? 'scale-110' : 'group-hover:scale-110'
                        }`} />
                        <span className="text-base font-semibold">{link.name}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* CTA Button with modern design */}
                <div className="mt-auto pt-8 pb-4">
                  <Button
                    onClick={() => handleNavClick('/#footer')}
                    className="w-full gap-3 bg-gradient-to-r from-aqua-primary to-aqua-bright hover:from-aqua-deep hover:to-aqua-primary text-white min-h-[60px] text-base font-bold rounded-2xl shadow-lg shadow-aqua-primary/30 hover:shadow-xl hover:shadow-aqua-primary/40 hover:scale-[1.02] transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                    Заказать звонок
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
