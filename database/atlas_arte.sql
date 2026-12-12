-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 12-12-2026 a las 16:54:20
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `atlas_arte`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `obras_arte`
--

CREATE TABLE `obras_arte` (
  `id` bigint(20) NOT NULL,
  `autor` varchar(255) DEFAULT NULL,
  `disciplina` varchar(255) NOT NULL,
  `epoca` varchar(255) NOT NULL,
  `estilo` varchar(255) NOT NULL,
  `imagen` varchar(255) NOT NULL,
  `lat` double DEFAULT NULL,
  `lng` double DEFAULT NULL,
  `obra_destacada` varchar(255) NOT NULL,
  `resumen` text NOT NULL,
  `siglos` varchar(255) NOT NULL,
  `ubicacion` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `obras_arte`
--

INSERT INTO `obras_arte` (`id`, `autor`, `disciplina`, `epoca`, `estilo`, `imagen`, `lat`, `lng`, `obra_destacada`, `resumen`, `siglos`, `ubicacion`) VALUES
(1, 'Ictino y Calícrates', 'Arquitectura', 'Antigüedad', 'Arquitectura Clásica (Grecia)', '/partenon.jpg', 37.9715, 23.7267, 'El Partenón', 'Templo dórico consagrado a Atenea Partenos en la Acrópolis. Máximo exponente del equilibrio matemático y la corrección óptica.', '447 a.C. - 432 a.C.', 'Atenas, Grecia'),
(2, 'Jean de Chelles / Pierre de Montreuil', 'Arquitectura', 'Edad Media', 'Arquitectura Gótica', '/notre-dame.jpg', 48.853, 2.3499, 'Catedral de Notre-Dame', 'Obra maestra del gótico francés que eleva la altura de las naves mediante arbotantes exteriores y grandes rosetones.', '1163 - 1345', 'París, Francia'),
(3, 'Leonardo da Vinci', 'Pintura', 'Edad Moderna', 'Renacimiento (Cinquecento)', '/mona-lisa.jpg', 48.8606, 2.3376, 'La Gioconda (Mona Lisa)', 'Obra cumbre del humanismo renacentista. Destaca por el dominio del sfumato, la perspectiva aérea y la profundidad psicológica.', '1503 - 1519', 'Museo del Louvre, París'),
(4, 'Diego Velázquez', 'Pintura', 'Edad Moderna', 'Barroco', '/las-meninas.jpg', 40.4138, -3.6921, 'Las Meninas (La familia de Felipe IV)', 'Obra maestra del Siglo de Oro español. Juega con la perspectiva, el reflejo del espejo y la luz natural para integrar al espectador.', '1656', 'Museo del Prado, Madrid'),
(5, 'Miguel Ángel Buonarroti', 'Escultura', 'Edad Moderna', 'Renacimiento (Cinquecento)', '/david.jpg', 43.7768, 11.2588, 'David', 'Escultura de mármol blanco de más de 5 metros que captura la tensión psicológica previa al combate frente a Goliat.', '1501 - 1504', 'Galería de la Academia, Florencia');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `obra_caracteristicas`
--

CREATE TABLE `obra_caracteristicas` (
  `obra_id` bigint(20) NOT NULL,
  `caracteristica` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `obra_caracteristicas`
--

INSERT INTO `obra_caracteristicas` (`obra_id`, `caracteristica`) VALUES
(1, 'Orden dórico'),
(1, 'Correcciones ópticas (éntasis)'),
(1, 'Mármol pentélico'),
(1, 'Proporción áurea'),
(2, 'Arco apuntado'),
(2, 'Bóveda de crucería'),
(2, 'Arbotantes exteriores'),
(2, 'Vidrieras y rosetones'),
(3, 'Técnica del sfumato'),
(3, 'Composición piramidal'),
(3, 'Perspectiva atmosférica'),
(3, 'Óleo sobre tabla de álamo'),
(4, 'Perspectiva aérea'),
(4, 'Juego de espejos y planos'),
(4, 'Pincelada suelta y precisa'),
(4, 'Realismo psicológico'),
(5, 'Contraposto clásico'),
(5, 'Terribilità expresiva'),
(5, 'Estudio anatómico monumental'),
(5, 'Bloque único de mármol de Carrara');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `obras_arte`
--
ALTER TABLE `obras_arte`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `obra_caracteristicas`
--
ALTER TABLE `obra_caracteristicas`
  ADD KEY `FKf147aucu40nab1638e96dqfdh` (`obra_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `obras_arte`
--
ALTER TABLE `obras_arte`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `obra_caracteristicas`
--
ALTER TABLE `obra_caracteristicas`
  ADD CONSTRAINT `FKf147aucu40nab1638e96dqfdh` FOREIGN KEY (`obra_id`) REFERENCES `obras_arte` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
