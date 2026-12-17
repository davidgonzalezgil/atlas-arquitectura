package com.atlasarte.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    // Credenciales del administrador para la defensa del TFG
    private static final String ADMIN_USER = "admin";
    private static final String ADMIN_PASS = "atlas2026";

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credenciales) {
        String usuario = credenciales.get("usuario");
        String password = credenciales.get("password");

        if (ADMIN_USER.equals(usuario) && ADMIN_PASS.equals(password)) {
            String token = "atlas-token-" + UUID.randomUUID();
            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "usuario", usuario,
                    "rol", "ADMIN"));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "Usuario o contraseña incorrectos"));
    }
}