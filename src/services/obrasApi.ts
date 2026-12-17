import type { ObraArte } from '../data/arquitectura';

const API_URL = 'http://localhost:8080/api/obras';

export interface ObraBackend extends ObraArte {
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura';
  lat?: number;
  lng?: number;
}

export async function obtenerObrasAPI(disciplina?: string): Promise<ObraBackend[]> {
  const url = disciplina ? `${API_URL}?disciplina=${encodeURIComponent(disciplina)}` : API_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error al conectar con el servidor Spring Boot');
  return res.json();
}

export async function crearObraAPI(obra: Omit<ObraBackend, 'id'>): Promise<ObraBackend> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obra),
  });
  if (!res.ok) throw new Error('No se pudo guardar la obra');
  return res.json();
}

export async function actualizarObraAPI(id: number, obra: Omit<ObraBackend, 'id'>): Promise<ObraBackend> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obra),
  });
  if (!res.ok) throw new Error('No se pudo actualizar la obra');
  return res.json();
}

export async function eliminarObraAPI(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('No se pudo eliminar la obra');
}

export async function subirImagenAPI(archivo: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', archivo);

  const res = await fetch('http://localhost:8080/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) throw new Error('Error al subir la imagen al servidor');
  const data = await res.json();
  return data.url;
}

export async function loginAdminAPI(usuario: string, password: string): Promise<string> {
  const res = await fetch('http://localhost:8080/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password }),
  });

  if (!res.ok) {
    throw new Error('Credenciales incorrectas');
  }

  const data = await res.json();
  return data.token;
}