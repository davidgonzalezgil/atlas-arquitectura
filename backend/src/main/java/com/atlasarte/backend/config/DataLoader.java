package com.atlasarte.backend.config;

import com.atlasarte.backend.model.ObraArte;
import com.atlasarte.backend.repository.ObraArteRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

        private final ObraArteRepository repository;

        public DataLoader(ObraArteRepository repository) {
                this.repository = repository;
        }

        @Override
        public void run(String... args) {
                if (repository.count() > 0)
                        return;

                List<ObraArte> obrasIniciales = List.of(
                                new ObraArte(
                                                null,
                                                "Arquitectura",
                                                "Arquitectura Clásica (Grecia)",
                                                "Antigüedad",
                                                "447 a.C. - 432 a.C.",
                                                "El Partenón",
                                                "Ictino y Calícrates",
                                                "Atenas, Grecia",
                                                "/partenon.jpg",
                                                "Templo dórico consagrado a Atenea Partenos en la Acrópolis. Máximo exponente del equilibrio matemático y la corrección óptica.",
                                                List.of("Orden dórico", "Correcciones ópticas (éntasis)",
                                                                "Mármol pentélico",
                                                                "Proporción áurea"),
                                                37.9715, 23.7267),
                                new ObraArte(
                                                null,
                                                "Arquitectura",
                                                "Arquitectura Gótica",
                                                "Edad Media",
                                                "1163 - 1345",
                                                "Catedral de Notre-Dame",
                                                "Jean de Chelles / Pierre de Montreuil",
                                                "París, Francia",
                                                "/notre-dame.jpg",
                                                "Obra maestra del gótico francés que eleva la altura de las naves mediante arbotantes exteriores y grandes rosetones.",
                                                List.of("Arco apuntado", "Bóveda de crucería", "Arbotantes exteriores",
                                                                "Vidrieras y rosetones"),
                                                48.8530, 2.3499),
                                new ObraArte(
                                                null,
                                                "Pintura",
                                                "Renacimiento (Cinquecento)",
                                                "Edad Moderna",
                                                "1503 - 1519",
                                                "La Gioconda (Mona Lisa)",
                                                "Leonardo da Vinci",
                                                "Museo del Louvre, París",
                                                "/mona-lisa.jpg",
                                                "Obra cumbre del humanismo renacentista. Destaca por el dominio del sfumato, la perspectiva aérea y la profundidad psicológica.",
                                                List.of("Técnica del sfumato", "Composición piramidal",
                                                                "Perspectiva atmosférica",
                                                                "Óleo sobre tabla de álamo"),
                                                48.8606, 2.3376),
                                new ObraArte(
                                                null,
                                                "Pintura",
                                                "Barroco",
                                                "Edad Moderna",
                                                "1656",
                                                "Las Meninas (La familia de Felipe IV)",
                                                "Diego Velázquez",
                                                "Museo del Prado, Madrid",
                                                "/las-meninas.jpg",
                                                "Obra maestra del Siglo de Oro español. Juega con la perspectiva, el reflejo del espejo y la luz natural para integrar al espectador.",
                                                List.of("Perspectiva aérea", "Juego de espejos y planos",
                                                                "Pincelada suelta y precisa",
                                                                "Realismo psicológico"),
                                                40.4138, -3.6921),
                                new ObraArte(
                                                null,
                                                "Escultura",
                                                "Renacimiento (Cinquecento)",
                                                "Edad Moderna",
                                                "1501 - 1504",
                                                "David",
                                                "Miguel Ángel Buonarroti",
                                                "Galería de la Academia, Florencia",
                                                "/david.jpg",
                                                "Escultura de mármol blanco de más de 5 metros que captura la tensión psicológica previa al combate frente a Goliat.",
                                                List.of("Contraposto clásico", "Terribilità expresiva",
                                                                "Estudio anatómico monumental",
                                                                "Bloque único de mármol de Carrara"),
                                                43.7768, 11.2588));

                repository.saveAll(obrasIniciales);
                System.out.println("✅ Obras iniciales cargadas en MySQL correctamente.");
        }
}