package com.atlasarte.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Table(name = "obras_arte")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ObraArte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String disciplina;

    @Column(nullable = false)
    private String estilo;

    @Column(nullable = false)
    private String epoca;

    @Column(nullable = false)
    private String siglos;

    @Column(name = "obra_destacada", nullable = false)
    private String obraDestacada;

    private String autor;

    @Column(nullable = false)
    private String ubicacion;

    @Column(nullable = false)
    private String imagen;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String resumen;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "obra_caracteristicas", joinColumns = @JoinColumn(name = "obra_id"))
    @Column(name = "caracteristica")
    private List<String> caracteristicas;

    private Double lat;
    private Double lng;
}