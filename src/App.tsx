import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavoritosProvider } from './context/FavoritosContext';
import { Navbar } from './components/Navbar';
import { ArquitecturaPage } from './pages/ArquitecturaPage';
import { PinturaPage } from './pages/PinturaPage';
import { EsculturaPage } from './pages/EsculturaPage';
import { CronologiaPage } from './pages/CronologiaPage';
import { ComparadorPage } from './pages/ComparadorPage';
import { MapaPage } from './pages/MapaPage';
import { QuizPage } from './pages/QuizPage';
import { FavoritosPage } from './pages/FavoritosPage';
import './App.css';

function App() {
  const [modoNoche, setModoNoche] = useState<boolean>(() => {
    return localStorage.getItem('atlas_arte_tema') === 'noche';
  });

  useEffect(() => {
    document.body.classList.toggle('tema-noche', modoNoche);
    localStorage.setItem('atlas_arte_tema', modoNoche ? 'noche' : 'dia');
  }, [modoNoche]);

  return (
    <FavoritosProvider>
      <BrowserRouter>
        <Navbar modoNoche={modoNoche} setModoNoche={setModoNoche} />
        <Routes>
          <Route path="/" element={<ArquitecturaPage />} />
          <Route path="/pintura" element={<PinturaPage />} />
          <Route path="/escultura" element={<EsculturaPage />} />
          <Route path="/cronologia" element={<CronologiaPage />} />
          <Route path="/comparador" element={<ComparadorPage />} />
          <Route path="/mapa" element={<MapaPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/favoritos" element={<FavoritosPage />} />
        </Routes>
      </BrowserRouter>
    </FavoritosProvider>
  );
}

export default App;