package com.atlasarte.backend.repository;

import com.atlasarte.backend.model.ObraArte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ObraArteRepository extends JpaRepository<ObraArte, Long> {
    List<ObraArte> findByDisciplinaIgnoreCase(String disciplina);

    List<ObraArte> findByEpocaIgnoreCase(String epoca);
}