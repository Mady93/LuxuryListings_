package com.javainuse.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import com.javainuse.entities.Immobile;
import org.springframework.stereotype.Repository;

@Repository
public interface ImmobileRepository extends JpaRepository<Immobile, Long>{

    Long countByNotDeleted();
    Page<Immobile> findByNotDeleted(Pageable pageable);

    Long countByDeleted();
    Page<Immobile> findByDeleted(Pageable pageable);

    Optional<Immobile> findByIdByNotDeleted(Long immobileId);

    List<Immobile> findByNotDeletedList();
    
}
