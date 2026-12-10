import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home/Home';
import Brand from './pages/Brand/Brand';
import ESG from './pages/ESG/ESG';
import Product from './pages/Product/Product';
import TheSound from './pages/TheSound/TheSound';
import ContactSONEX from './pages/ContactSONEX/ContactSONEX';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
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
