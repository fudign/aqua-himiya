import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Total number of frames
const TOTAL_FRAMES = 192;

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Preload images with priority loading (first and last frames first)
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let loadedCount = 0;

    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount === TOTAL_FRAMES) {
        setImagesLoaded(true);
      } else if (loadedCount === 1) {
        // Show first frame immediately
        setImagesLoaded(true);
      }
    };

    // Load first frame with priority
    const loadImage = (index: number) => {
      const img = new Image();
      const frameNumber = String(index).padStart(3, '0');
      img.src = `/animation/ezgif-frame-${frameNumber}.jpg`;
      img.onload = checkAllLoaded;
      img.onerror = checkAllLoaded;
      loadedImages[index - 1] = img;
    };

    // Load first frame immediately
    loadImage(1);

    // Load rest of frames
    // Use setTimeout as fallback for requestIdleCallback
    const loadRemainingFrames = () => {
      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        loadImage(i);
      }
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadRemainingFrames, { timeout: 1000 });
    } else {
      setTimeout(loadRemainingFrames, 100);
    }

    setImages(loadedImages);
  }, []);

  // Handle scroll-based frame animation with throttling - reduced to every 3 frames
  useEffect(() => {
    let ticking = false;
    let lastFrame = -1;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) {
            ticking = false;
            return;
          }

          const scrollY = window.scrollY;
          const pageMiddle = document.documentElement.scrollHeight / 2;
          const progress = Math.max(0, Math.min(1, scrollY / pageMiddle));

          const frameIndex = Math.floor(progress * (TOTAL_FRAMES - 1)) + 1;
          const targetFrame = Math.min(frameIndex, TOTAL_FRAMES);

          // Only update if frame changed by at least 2 to reduce re-renders
          if (Math.abs(targetFrame - lastFrame) >= 2 || targetFrame === 1 || targetFrame === TOTAL_FRAMES) {
            setScrollProgress(progress);
            setCurrentFrame(targetFrame);
            lastFrame = targetFrame;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Draw current frame on canvas with optimized performance
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true,
      willReadFrequently: false,
    });
    if (!ctx) return;

    const img = images[currentFrame - 1];
    if (!img || !img.complete) return;

    // Limit DPR to 1.5 and reduce resolution on mobile for better performance
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Set canvas size accounting for device pixel ratio
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Scale context to match device pixel ratio
    ctx.scale(dpr, dpr);

    // Use low quality on mobile, medium on desktop
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = window.innerWidth < 768 ? 'low' : 'medium';

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Calculate scaling to cover the canvas
    const scale = Math.max(width / img.width, height / img.height);
    const x = (width - img.width * scale) / 2;
    const y = (height - img.height * scale) / 2;

    // Draw image
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  }, [currentFrame, imagesLoaded, images]);

  // Handle window resize with debouncing
  useEffect(() => {
    let resizeTimeout: number;

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setCurrentFrame(prev => prev);
      }, 250);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Calculate opacity - fade out gradually - memoized
  const backgroundOpacity = useMemo(() => {
    return scrollProgress < 0.6
      ? 1
      : Math.max(0, 1 - ((scrollProgress - 0.6) / 0.4) * 1.2);
  }, [scrollProgress]);

  return (
    <>
      {/* Fixed Parallax Background */}
      <div
        className="fixed inset-0 w-full h-full transition-opacity duration-200 ease-out pointer-events-none"
        style={{
          opacity: backgroundOpacity,
          willChange: 'opacity',
          zIndex: 0,
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{
            imageRendering: 'auto',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
        />
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />

        {!imagesLoaded && (
          <div className="absolute inset-0 bg-gradient-to-b from-aqua-deep via-aqua-primary to-aqua-bright flex items-center justify-center">
            <div className="text-white text-lg font-medium animate-pulse">Загрузка анимации...</div>
          </div>
        )}
      </div>

      {/* Hero Section Content */}
      <section
        ref={sectionRef}
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ zIndex: 1 }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <span className="w-2 h-2 rounded-full bg-aqua-light animate-pulse-glow" />
              <span className="text-white/90 text-sm font-medium">
                Профессиональные решения для бассейнов
              </span>
            </div>
          </div>

          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.5s' }}
          >
            Профессиональная химия
            <br />
            <span className="text-aqua-light">и оборудование</span>
            <br />
            для бассейнов
          </h1>

          <p
            className={`text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.7s' }}
          >
            Комплексные решения для чистоты и безопасности воды.
            Официальные поставщики, сертифицированная продукция,
            доставка по всей стране.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.9s' }}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('#catalog')}
              className="gap-2 bg-white text-aqua-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-glow-lg transition-all hover:scale-105"
            >
              Перейти в каталог
              <ArrowRight className="w-5 h-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#footer')}
              className="gap-2 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 px-8 py-6 text-lg font-semibold rounded-xl transition-all hover:scale-105"
            >
              Получить консультацию
            </Button>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '1.1s' }}
          >
            {[
              { value: '15+', label: 'лет на рынке' },
              { value: '5000+', label: 'клиентов' },
              { value: '50+', label: 'брендов' },
              { value: '24/7', label: 'поддержка' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300 cursor-default group"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1 group-hover:text-aqua-light transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <button
            onClick={() => scrollToSection('#benefits')}
            className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <span className="text-sm">Листайте вниз</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </section>
    </>
  );
}
