import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';
import './HeroContentBlock.css';

// Регистрируем плагины GSAP
gsap.registerPlugin(ScrollTrigger, CustomEase);

// Типы
interface SoundManager {
  sounds: { [key: string]: HTMLAudioElement };
  isEnabled: boolean;
  enableAudio: () => void;
  play: (soundName: string, delay?: number) => void;
  addSound: (name: string, url: string, volume?: number) => void;
}

interface Section {
  id: number;
  artist: string;
  category: string;
  featured: string;
  background: string;
}

// Данные секций
const sections: Section[] = [
  { id: 0, artist: 'Silence', category: 'Reduction', featured: 'Creative Elements', background: 'https://assets.codepen.io/7558/flame-glow-blur-001.jpg' },
  { id: 1, artist: 'Meditation', category: 'Essence', featured: 'Inner Stillness', background: 'https://assets.codepen.io/7558/flame-glow-blur-002.jpg' },
  { id: 2, artist: 'Intuition', category: 'Space', featured: 'Deep Knowing', background: 'https://assets.codepen.io/7558/flame-glow-blur-003.jpg' },
  { id: 3, artist: 'Authenticity', category: 'Resonance', featured: 'True Expression', background: 'https://assets.codepen.io/7558/flame-glow-blur-004.jpg' },
  { id: 4, artist: 'Presence', category: 'Truth', featured: 'Now Moment', background: 'https://assets.codepen.io/7558/flame-glow-blur-005.jpg' },
  { id: 5, artist: 'Listening', category: 'Feeling', featured: 'Deep Attention', background: 'https://assets.codepen.io/7558/flame-glow-blur-006.jpg' },
  { id: 6, artist: 'Curiosity', category: 'Clarity', featured: 'Open Exploration', background: 'https://assets.codepen.io/7558/flame-glow-blur-007.jpg' },
  { id: 7, artist: 'Patience', category: 'Emptiness', featured: 'Calm Waiting', background: 'https://assets.codepen.io/7558/flame-glow-blur-008.jpg' },
  { id: 8, artist: 'Surrender', category: 'Awareness', featured: 'Let Go Control', background: 'https://assets.codepen.io/7558/flame-glow-blur-009.jpg' },
  { id: 9, artist: 'Simplicity', category: 'Minimalism', featured: 'Pure Essence', background: 'https://assets.codepen.io/7558/flame-glow-blur-010.jpg' }
];

// Менеджер звуков
class SoundManagerImpl implements SoundManager {
  sounds: { [key: string]: HTMLAudioElement } = {};
  isEnabled = false;

  constructor() {
    this.init();
  }

  init() {
    this.loadSound('hover', 'https://assets.codepen.io/7558/click-reverb-001.mp3');
    this.loadSound('click', 'https://assets.codepen.io/7558/shutter-fx-001.mp3');
    this.loadSound('textChange', 'https://assets.codepen.io/7558/whoosh-fx-001.mp3');
  }

  loadSound(name: string, url: string) {
    const audio = new Audio(url);
    audio.preload = 'auto';
    if (name === 'hover') {
      audio.volume = 0.15;
    } else {
      audio.volume = 0.3;
    }
    this.sounds[name] = audio;
  }

  enableAudio() {
    if (!this.isEnabled) {
      this.isEnabled = true;
    }
  }

  play(soundName: string, delay = 0) {
    if (this.isEnabled && this.sounds[soundName]) {
      if (delay > 0) {
        setTimeout(() => {
          this.sounds[soundName].currentTime = 0;
          this.sounds[soundName].play().catch(console.error);
        }, delay);
      } else {
        this.sounds[soundName].currentTime = 0;
        this.sounds[soundName].play().catch(console.error);
      }
    }
  }

  addSound(name: string, url: string, volume = 0.3) {
    this.loadSound(name, url);
    if (this.sounds[name]) {
      this.sounds[name].volume = volume;
    }
  }
}

const soundManager = new SoundManagerImpl();

interface HeroContentBlockProps {
  isMobile: boolean;
}

const HeroContentBlock: React.FC<HeroContentBlockProps> = ({ isMobile }) => {
  const [loading, setLoading] = useState(true);
  const [loadingCounter, setLoadingCounter] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [debugVisible, setDebugVisible] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const fixedContainerRef = useRef<HTMLDivElement>(null);
  const backgroundContainerRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const isAnimatingRef = useRef(false);
  const contentSectionsRef = useRef<(HTMLElement | null)[]>([]);

  // Инициализация Lenis для плавного скролла
  useEffect(() => {
    const initLenis = () => {
      lenisRef.current = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      gsap.ticker.add((time: number) => {
        if (lenisRef.current) {
          lenisRef.current.raf(time * 1000);
        }
      });
      gsap.ticker.lagSmoothing(0);
    };

    setTimeout(() => {
      document.fonts.ready.then(() => {
        initLenis();
        initPage();
      });
    }, 500);

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Загрузка
  useEffect(() => {
    if (!loading) return;

    const counterInterval = setInterval(() => {
      setLoadingCounter(prev => {
        const newValue = prev + Math.random() * 3 + 1;
        if (newValue >= 100) {
          clearInterval(counterInterval);
          setTimeout(() => {
            setLoading(false);
            animateContent();
          }, 200);
          return 100;
        }
        return newValue;
      });
    }, 30);

    return () => clearInterval(counterInterval);
  }, [loading]);

  // Инициализация страницы
  const initPage = () => {
    CustomEase.create('customEase', 'M0,0 C0.86,0 0.07,1 1,1');

    // Настройка фиксированного контейнера
    ScrollTrigger.create({
      trigger: '.fixed-section',
      start: 'top top',
      end: 'bottom bottom',
      pin: '.fixed-container',
      pinSpacing: true,
    });

    // Инициализация секций контента для скролла
    contentSectionsRef.current.forEach((section, index) => {
      if (section) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            if (!isAnimatingRef.current) {
              changeSection(index);
            }
          },
          onEnterBack: () => {
            if (!isAnimatingRef.current) {
              changeSection(index);
            }
          },
        });
      }
    });

    // Обработчики клавиатуры
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'h') {
        setDebugVisible(prev => !prev);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  };

  // Анимация контента
  const animateContent = () => {
    const categoryItems = document.querySelectorAll('.category');
    
    categoryItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('loaded');
      }, index * 60 + 200);
    });
  };

  // Навигация по секциям через скролл
  const scrollToSection = (index: number) => {
    if (index === currentSection || isAnimatingRef.current) {
      return;
    }

    if (soundEnabled) {
      soundManager.play('click');
    }

    const targetSection = contentSectionsRef.current[index];
    if (targetSection && lenisRef.current) {
      lenisRef.current.scrollTo(targetSection, {
        offset: 0,
        duration: 1.5
      });
    }
  };

  // Функция смены секции
  const changeSection = (newSection: number) => {
    if (isAnimatingRef.current) return;
    
    isAnimatingRef.current = true;
    const previousSection = currentSection;

    setCurrentSection(newSection);

    // Анимация фона
    const backgrounds = document.querySelectorAll('.background-image');
    backgrounds.forEach(bg => {
      bg.classList.remove('active', 'previous');
    });

    const activeBg = document.getElementById(`background-${newSection}`);
    const prevBg = document.getElementById(`background-${previousSection}`);

    if (prevBg) {
      prevBg.classList.add('previous');
      gsap.to(prevBg, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    }

    if (activeBg) {
      activeBg.classList.add('active');
      gsap.fromTo(activeBg, 
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.inOut' }
      );
    }

    // Анимация центрального текста
    const prevFeatured = document.getElementById(`featured-${previousSection}`);
    const newFeatured = document.getElementById(`featured-${newSection}`);

    if (prevFeatured) {
      gsap.to(prevFeatured, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: 'power2.out',
        onComplete: () => {
          prevFeatured.classList.remove('active');
        }
      });
    }

    if (newFeatured) {
      newFeatured.classList.add('active');
      gsap.fromTo(newFeatured, 
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          ease: 'power2.out',
          onComplete: () => {
            isAnimatingRef.current = false;
          }
        }
      );
    } else {
      isAnimatingRef.current = false;
    }

    // Анимация правой колонки (categories)
    const categories = document.querySelectorAll('.category');
    categories.forEach((category, i) => {
      if (i === newSection) {
        category.classList.add('active');
        gsap.to(category, {
          opacity: 1,
          x: -10,
          duration: 0.4,
          ease: 'power2.out'
        });
      } else {
        category.classList.remove('active');
        gsap.to(category, {
          opacity: 0.3,
          x: 0,
          duration: 0.4,
          ease: 'power2.out'
        });
      }
    });

    // Воспроизводим звук смены текста
    if (soundEnabled) {
      soundManager.play('textChange', 200);
    }
  };

  const handleSoundToggle = () => {
    if (!soundEnabled) {
      soundManager.enableAudio();
      setSoundEnabled(true);
      soundManager.play('click');
    } else {
      soundManager.isEnabled = false;
      setSoundEnabled(false);
      Object.values(soundManager.sounds).forEach(sound => {
        sound.pause();
        sound.currentTime = 0;
      });
    }
  };

  const handleHoverSound = () => {
    if (soundEnabled) {
      soundManager.play('hover');
    }
  };

  if (loading) {
    return (
      <div className="loading-overlay">
        Loading <span className="loading-counter">[{Math.floor(loadingCounter).toString().padStart(2, '0')}]</span>
      </div>
    );
  }

  return (
    <div className="hero-content-block">
      <div className={`debug-info ${debugVisible ? 'visible' : ''}`}>
        Current Section: {currentSection} | Animating: {isAnimatingRef.current ? 'Yes' : 'No'}
      </div>

      <button 
        className={`sound-toggle ${!soundEnabled ? 'disabled' : ''}`}
        onClick={handleSoundToggle}
      >
        <div className="sound-dots">
          <div className={`sound-dot ${soundEnabled ? 'animated' : ''}`}></div>
          <div className={`sound-dot ${soundEnabled ? 'animated' : ''}`}></div>
          <div className={`sound-dot ${soundEnabled ? 'animated' : ''}`}></div>
          <div className={`sound-dot ${soundEnabled ? 'animated' : ''}`}></div>
        </div>
      </button>

      <div className="scroll-container" ref={scrollContainerRef}>
        <div className="fixed-section">
          <div className="fixed-container" ref={fixedContainerRef}>
            <div className="background-container" ref={backgroundContainerRef}>
              {sections.map((section, index) => (
                <img
                  key={section.id}
                  src={section.background}
                  alt={`Background ${index + 1}`}
                  className={`background-image ${index === 0 ? 'active' : ''}`}
                  id={`background-${index}`}
                />
              ))}
            </div>

            <div className="grid-container">
              <div className="content">
                {/* Левая колонка удалена по требованию */}

                <div className="featured" ref={featuredRef} id="featured">
                  {sections.map((section) => (
                    <div
                      key={section.id}
                      className={`featured-content ${section.id === currentSection ? 'active' : ''}`}
                      id={`featured-${section.id}`}
                      data-index={section.id}
                    >
                      <h3>{section.featured}</h3>
                    </div>
                  ))}
                </div>

                <div className="right-column" ref={rightColumnRef} id="right-column">
                  {sections.map((section) => (
                    <div
                      key={section.id}
                      className={`category ${section.id === currentSection ? 'active' : ''} loaded`}
                      id={`category-${section.id}`}
                      data-index={section.id}
                      onClick={() => scrollToSection(section.id)}
                      onMouseEnter={handleHoverSound}
                    >
                      {section.category}
                    </div>
                  ))}
                </div>
              </div>

              
            </div>
          </div>
        </div>

        {/* Секции контента для скролла */}
        <div className="content-sections">
          {sections.map((section, index) => (
            <section
              key={section.id}
              className="content-section"
              ref={el => {
                if (el) contentSectionsRef.current[index] = el;
              }}
              id={`content-section-${index}`}
            >
              <div className="section-content">
                <h2>{section.featured}</h2>
                <p>{section.artist} - {section.category}</p>
                <div className="section-description">
                  <p>Discover the essence of {section.featured.toLowerCase()} through our curated experience.</p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroContentBlock;