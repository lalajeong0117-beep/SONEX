import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Brand from './pages/Brand/Brand';
import ESG from './pages/ESG/ESG';
import Collection from './pages/Collection/Collection';
import TheSound from './pages/TheSound/TheSound';
import DesignLab from './pages/DesignLab/DesignLab';
import Experiences from './pages/Experiences/Experiences';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/esg" element={<ESG />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/the-sound" element={<TheSound />} />
          <Route path="/design-lab" element={<DesignLab />} />
          <Route path="/experiences" element={<Experiences />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
