# Atlas de Arte — Plataforma Interactiva Full-Stack (TFG)

Aplicación web interactiva para el estudio, comparación y gestión de la Historia del Arte (Arquitectura, Pintura y Escultura). Combina un cliente SPA desarrollado en **React + TypeScript** con una API REST en **Java Spring Boot** conectada a **MySQL**.

---

## Arquitectura y Stack Tecnológico

* **Frontend (`/`):** React 19, TypeScript, Vite, React Router DOM, Leaflet (mapa interactivo) y Context API (gestión de favoritos, progreso de estudio y tema día/noche).
* **Backend (`/backend`):** Java, Spring Boot (Spring Web, Spring Data JPA), arquitectura en capas (`Model`, `Repository`, `Controller`, `Config`).
* **Base de Datos:** MySQL (`atlas_arte`), con carga inicial automatizada (`DataLoader`) y volcado SQL de respaldo (`/database/atlas_arte.sql`).

---

## Requisitos Previos

* **Node.js** (v18 o superior)
* **Java JDK** (v17 o superior) y **Maven**
* **MySQL** (v8.0 o XAMPP)

---

## Instalación y Puesta en Marcha en Local

### 1. Base de Datos (MySQL)
1. Arranca el servicio **MySQL** (por ejemplo, desde el panel de XAMPP).
2. Crea una base de datos vacía llamada `atlas_arte` con cotejamiento `utf8mb4_general_ci` (o importa el archivo `/database/atlas_arte.sql` desde phpMyAdmin).

### 2. Servidor Backend (Spring Boot)
Abre una terminal en la carpeta `/backend` y ejecuta:
```bash
./mvnw spring-boot:run