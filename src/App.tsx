import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ArquitecturaPage } from './pages/ArquitecturaPage';
import { PinturaPage } from './pages/PinturaPage';
import { EsculturaPage } from './pages/EsculturaPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ArquitecturaPage />} />
        <Route path="/pintura" element={<PinturaPage />} />
        <Route path="/escultura" element={<EsculturaPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;