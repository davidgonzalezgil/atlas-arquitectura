package com.atlasarte.backend.controller;

import com.atlasarte.backend.model.ObraArte;
import com.atlasarte.backend.repository.ObraArteRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/obras")
@CrossOrigin(origins = "http://localhost:5173")
public class ObraArteController {

    private final ObraArteRepository repository;

    public ObraArteController(ObraArteRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<ObraArte> obtenerTodas(@RequestParam(required = false) String disciplina) {
        if (disciplina != null && !disciplina.isBlank()) {
            return repository.findByDisciplinaIgnoreCase(disciplina);
        }
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ObraArte> obtenerPorId(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ObraArte crearObra(@RequestBody ObraArte obra) {
        return repository.save(obra);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ObraArte> actualizarObra(@PathVariable Long id, @RequestBody ObraArte datos) {
        return repository.findById(id).map(obra -> {
            obra.setDisciplina(datos.getDisciplina());
            obra.setEstilo(datos.getEstilo());
            obra.setEpoca(datos.getEpoca());
            obra.setSiglos(datos.getSiglos());
            obra.setObraDestacada(datos.getObraDestacada());
            obra.setAutor(datos.getAutor());
            obra.setUbicacion(datos.getUbicacion());
            obra.setImagen(datos.getImagen());
            obra.setResumen(datos.getResumen());
            obra.setCaracteristicas(datos.getCaracteristicas());
            obra.setLat(datos.getLat());
            obra.setLng(datos.getLng());
            return ResponseEntity.ok(repository.save(obra));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarObra(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}