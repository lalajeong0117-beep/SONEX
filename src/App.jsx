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

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(refreshId);
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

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
    lenis.scrollTo(0, { immediate: true, force: true });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let imgRefreshRaf = 0;
    const scheduleRefresh = () => {
      cancelAnimationFrame(imgRefreshRaf);
      imgRefreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const handleMediaLoad = (event) => {
      if (event.target && event.target.tagName === 'IMG') {
        scheduleRefresh();
      }
    };

    window.addEventListener('load', scheduleRefresh);
    document.addEventListener('load', handleMediaLoad, true);
    document.fonts?.ready?.then(scheduleRefresh);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      cancelAnimationFrame(imgRefreshRaf);
      window.removeEventListener('load', scheduleRefresh);
      document.removeEventListener('load', handleMediaLoad, true);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      delete window.__lenis;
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
