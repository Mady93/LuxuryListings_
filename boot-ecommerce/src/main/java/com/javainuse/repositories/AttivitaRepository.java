package com.javainuse.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.javainuse.entities.Attivita;

@Repository
public interface AttivitaRepository extends JpaRepository<Attivita, Long>{

    List<Attivita> findByDeleted();
    List<Attivita> findByNotDeleted();
    Optional<Attivita> findByIdByNotDeleted(Long attivitaId);
    List<Attivita> findByNotDeletedAndByUserIdList(Long userId);
}
