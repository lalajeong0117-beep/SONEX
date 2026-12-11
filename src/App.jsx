import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home/Home';
import Brand from './pages/Brand/Brand';
import ESG from './pages/ESG/ESG';
import Product from './pages/Product/Product';
import TheSound from './pages/TheSound/TheSound';
import ContactSONEX from './pages/ContactSONEX/ContactSONEX';

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      duration: 1.2,
      lerp: 0.075,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.5,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      autoRaf: false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value, { immediate: true, force: true });
        }
        return lenis.animatedScroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    let rafId = requestAnimationFrame(raf);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh(true);
    });

    return () => {
      cancelAnimationFrame(refreshId);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/esg" element={<ESG />} />
          <Route path="/collection" element={<Product />} />
          <Route path="/the-sound" element={<TheSound />} />
          <Route path="/experiences" element={<ContactSONEX />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
