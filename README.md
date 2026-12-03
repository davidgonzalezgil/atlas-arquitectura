# 🏛️ Atlas de Historia de la Arquitectura

Aplicación web interactiva desarrollada con **React** y **TypeScript** que propone un recorrido cronológico por los principales estilos arquitectónicos de la historia del arte, desde el megalitismo hasta el deconstructivismo contemporáneo.

## ✨ Características

* **Recorrido cronológico completo:** 15 estilos arquitectónicos fundamentales ilustrados con su obra más representativa y ubicación.
* **Filtrado por épocas históricas:** Navegación rápida entre *Antigüedad*, *Edad Media*, *Edad Moderna*, *Siglo XIX* y *Siglo XX - XXI*.
* **Tarjetas interactivas:** Cada obra incluye un panel desplegable con su contexto histórico y un listado de sus características técnicas y estéticas principales.
* **Diseño responsivo:** Cuadrícula adaptable a cualquier tamaño de pantalla mediante CSS Grid.

## 🛠️ Tecnologías utilizadas

* **React** (Hooks: `useState` para gestión de filtros y estados de despliegue independientes).
* **TypeScript** (Tipado estricto mediante interfaces y union types para el modelo de datos).
* **Vite** (Entorno de desarrollo y empaquetado rápido).
* **CSS3** (Estilos personalizados con CSS Grid y Flexbox).

## 📂 Estructura del proyecto

```text
src/
├── components/
│   └── EstiloCard.tsx     # Componente reutilizable de tarjeta con desplegable
├── data/
│   └── arquitectura.ts    # Modelo de datos (interfaces) y listado de estilos
├── App.tsx                # Componente principal con lógica de filtrado por época
├── App.css                # Estilos generales y de tarjetas
└── main.tsx               # Punto de entrada de la aplicación
