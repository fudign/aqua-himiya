import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: 'Главная', href: '/' },
  { name: 'Каталог', href: '/catalog' },
  { name: 'О компании', href: '/#about' },
  { name: 'Услуги', href: '/#services' },
  { name: 'Контакты', href: '/#footer' },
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
        className={`max-w-7xl mx-auto px-6 py-4 rounded-[2rem] backdrop-blur-xl border-2 transition-all duration-500 ${
          isScrolled
            ? 'border-white/50 shadow-2xl'
            : 'border-white/30 shadow-xl'
        }`}
        style={{
          background: `linear-gradient(145deg,
            rgba(${255 - 255 * colorTransition}, ${255 - (255 - 153) * colorTransition}, ${255 - (255 - 204) * colorTransition}, ${0.15 + 0.85 * colorTransition}),
            rgba(${255 - 255 * colorTransition}, ${255 - (255 - 90) * colorTransition}, ${255 - (255 - 156) * colorTransition}, ${0.05 + 0.95 * colorTransition}))`,
          backdropFilter: 'blur(20px) saturate(150%)',
          WebkitBackdropFilter: 'blur(20px) saturate(150%)',
          boxShadow: colorTransition > 0.5
            ? '0 8px 32px 0 rgba(0, 153, 204, 0.4), inset 0 1px 2px 0 rgba(255, 255, 255, 0.3), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.2)'
            : '0 4px 24px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.15)',
          transform: 'translateZ(0)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 group transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <img
              src="/logo.svg"
              alt="AQUA ХИМИЯ"
              className="h-12 drop-shadow-2xl animate-fade-in-up"
              style={{
                filter: `brightness(${1 - colorTransition}) invert(${colorTransition})`,
                transition: 'filter 0.3s ease-out, transform 0.2s ease-out',
              }}
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link, index) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="relative px-4 py-2 text-sm font-semibold text-white/90 hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
                <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-white transform origin-left transition-all duration-300 ease-out scale-x-0 group-hover:scale-x-100 group-hover:h-1 shadow-lg" />
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button
              onClick={() => handleNavClick('/#footer')}
              className="gap-2 backdrop-blur-xl bg-white/30 text-white border-2 border-white/50 hover:bg-white/40 hover:scale-105 hover:-translate-y-0.5 active:scale-95 active:translate-y-0 transition-all duration-200 shadow-lg font-semibold group"
              style={{
                boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)',
              }}
            >
              <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform duration-200" />
              Заказать звонок
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="backdrop-blur-xl bg-white/30 text-white border-2 border-white/50 hover:bg-white/40 shadow-lg"
                style={{
                  boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.2)',
                }}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <div className="px-4 py-2 rounded-2xl bg-gradient-to-br from-aqua-light to-aqua-primary shadow-lg">
                    <img
                      src="/logo.svg"
                      alt="AQUA ХИМИЯ"
                      className="h-10 brightness-0 invert"
                    />
                  </div>
                </div>

                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => handleNavClick(link.href)}
                      className="px-4 py-3 text-slate-600 hover:text-aqua-primary hover:bg-aqua-pale rounded-lg transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  ))}
                </nav>

                <div className="mt-auto pt-6">
                  <Button
                    onClick={() => handleNavClick('/#footer')}
                    className="w-full gap-2 bg-aqua-primary hover:bg-aqua-deep text-white"
                  >
                    <Phone className="w-4 h-4" />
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
