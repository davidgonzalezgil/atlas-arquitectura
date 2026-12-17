package com.atlasarte.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/upload")
@CrossOrigin(origins = "http://localhost:5173")
public class UploadController {

    private final Path directorioUploads = Paths.get("uploads");

    @PostMapping
    public ResponseEntity<?> subirImagen(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "El archivo está vacío"));
        }

        try {
            if (!Files.exists(directorioUploads)) {
                Files.createDirectories(directorioUploads);
            }

            // Generar nombre único para evitar sobrescribir fotos con el mismo nombre
            String extension = "";
            String original = file.getOriginalFilename();
            if (original != null && original.contains(".")) {
                extension = original.substring(original.lastIndexOf("."));
            }
            String nombreUnico = UUID.randomUUID().toString() + extension;

            Path destino = directorioUploads.resolve(nombreUnico);
            Files.copy(file.getInputStream(), destino, StandardCopyOption.REPLACE_EXISTING);

            String urlPublica = "http://localhost:8080/uploads/" + nombreUnico;
            return ResponseEntity.ok(Map.of("url", urlPublica));

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al guardar la imagen"));
        }
    }
}