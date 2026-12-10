import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavoritosProvider } from './context/FavoritosContext';
import { Navbar } from './components/Navbar';
import { ArquitecturaPage } from './pages/ArquitecturaPage';
import { PinturaPage } from './pages/PinturaPage';
import { EsculturaPage } from './pages/EsculturaPage';
import { CronologiaPage } from './pages/CronologiaPage';
import { QuizPage } from './pages/QuizPage';
import { FavoritosPage } from './pages/FavoritosPage';
import './App.css';

function App() {
  return (
    <FavoritosProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<ArquitecturaPage />} />
          <Route path="/pintura" element={<PinturaPage />} />
          <Route path="/escultura" element={<EsculturaPage />} />
          <Route path="/cronologia" element={<CronologiaPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/favoritos" element={<FavoritosPage />} />
        </Routes>
      </BrowserRouter>
    </FavoritosProvider>
  );
}

export default App;